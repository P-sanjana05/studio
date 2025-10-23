'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { format } from 'date-fns';

import { getChatById, getMessagesByChatId, findUserById, createMessage } from '@/lib/data';
import { Chat, Message, User } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';
import { useTranslation } from '@/hooks/use-translation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { translateChatMessage } from '@/ai/flows/translate-chat';
import Link from 'next/link';
import { languages } from '@/lib/i18n';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';

export default function ChatPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const { t, language } = useTranslation();
  const { toast } = useToast();
  const { isMobile } = useSidebar();
  
  const chatId = Array.isArray(params.chatId) ? params.chatId[0] : params.chatId;

  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] =useState<Message[]>([]);
  const [participants, setParticipants] = useState<{ [key: string]: User }>({});
  const [newMessage, setNewMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatId) {
      const foundChat = getChatById(chatId);
      if (foundChat) {
        setChat(foundChat);
        setMessages(getMessagesByChatId(chatId));
        const participantDetails: { [key: string]: User } = {};
        foundChat.participants.forEach(pId => {
          const pUser = findUserById(pId);
          if(pUser) participantDetails[pId] = pUser;
        });
        setParticipants(participantDetails);
      }
    }
  }, [chatId]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight });
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !user || !chat) return;

    setIsSending(true);

    const recipientId = chat.participants.find(pId => pId !== user.id);
    const recipient = recipientId ? participants[recipientId] : null;

    let translatedText: string | undefined = undefined;
    let isTranslated = false;

    if (recipient && recipient.language !== user.language) {
      try {
        const translationResult = await translateChatMessage({
          text: newMessage,
          targetLanguage: languages.find(l => l.code === recipient.language)?.name || 'English',
        });
        translatedText = translationResult.translatedText;
        isTranslated = true;
      } catch (error) {
        console.error("Translation failed:", error);
        toast({
          variant: 'destructive',
          title: 'Translation Error',
          description: 'Could not translate the message.',
        });
      }
    }

    const messageToSend = {
        chatId: chat.id,
        senderId: user.id,
        text: newMessage,
        translatedText: translatedText,
        isTranslated: isTranslated,
    };
    
    const created = createMessage(messageToSend);
    setMessages(prev => [...prev, created]);
    setNewMessage('');
    setIsSending(false);
  };
  
  if (!chat || !user) {
    return <div className="flex h-full items-center justify-center p-4">Loading chat...</div>;
  }
  
  const otherParticipantId = chat.participants.find(p => p !== user.id);
  const otherParticipant = otherParticipantId ? participants[otherParticipantId] : null;

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col md:h-screen">
       <header className="flex items-center gap-4 border-b bg-background p-4 sticky top-14 md:top-0 bg-background z-10">
          {isMobile ? <SidebarTrigger /> : (
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
            </Button>
          )}
           <Button variant="ghost" size="icon" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
            </Button>
          {otherParticipant && (
            <Link href={`/post/${chat.postId}`} className="flex items-center gap-3">
                <Avatar>
                    <AvatarImage src={otherParticipant.avatarUrl} alt={otherParticipant.name} />
                    <AvatarFallback>{otherParticipant.name[0]}</AvatarFallback>
                </Avatar>
                <div className="grid gap-0.5">
                    <p className="font-semibold">{otherParticipant.name}</p>
                    <p className="text-xs text-muted-foreground">{`Chat regarding post #${chat.postId}`}</p>
                </div>
            </Link>
          )}
        </header>
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-4 space-y-4">
          {messages.map((msg, index) => {
            const sender = participants[msg.senderId];
            const isMe = msg.senderId === user.id;
            const msgLanguage = sender?.language;
            const showTranslated = !isMe && msg.isTranslated && language !== msgLanguage;

            return (
              <div key={index} className={cn('flex items-end gap-2', isMe ? 'justify-end' : 'justify-start')}>
                {!isMe && sender && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={sender.avatarUrl} alt={sender.name} />
                    <AvatarFallback>{sender.name[0]}</AvatarFallback>
                  </Avatar>
                )}
                <div className={cn('max-w-xs md:max-w-md rounded-lg p-3', isMe ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                  <p className="text-sm">{showTranslated ? msg.translatedText : msg.text}</p>
                  {showTranslated && (
                    <p className="mt-1 border-t border-muted-foreground/20 pt-1 text-xs opacity-70">
                      {t('chat.translation_notice')} {languages.find(l=> l.code === msgLanguage)?.name || 'original language'}
                    </p>
                  )}
                  <p className={cn("text-xs opacity-70 mt-1", isMe ? 'text-right' : 'text-left')}>
                    {format(new Date(msg.timestamp), 'p')}
                  </p>
                </div>
                {isMe && sender && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={sender.avatarUrl} alt={sender.name} />
                    <AvatarFallback>{sender.name[0]}</AvatarFallback>
                  </Avatar>
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>
      <div className="border-t bg-background p-4">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder={t('chat.input_placeholder')}
            autoComplete="off"
            disabled={isSending}
          />
          <Button type="submit" size="icon" disabled={!newMessage.trim() || isSending}>
            <Send className="h-4 w-4" />
            <span className="sr-only">{t('chat.send')}</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
