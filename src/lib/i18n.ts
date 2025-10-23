export const languages = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिंदी' },
  { code: 'te', name: 'తెలుగు' },
] as const;

export type LanguageCode = typeof languages[number]['code'];

export const translations: Record<LanguageCode, Record<string, string>> = {
  en: {
    // General
    'app.name': 'Neighbourly',
    'button.submit': 'Submit',
    'button.save': 'Save',
    'button.cancel': 'Cancel',
    'button.create': 'Create',
    
    // Auth
    'login.title': 'Welcome Back!',
    'login.subtitle': 'Sign in to help your neighbours.',
    'login.email': 'Email',
    'login.password': 'Password',
    'login.button': 'Login',
    'login.no_account': "Don't have an account?",
    'login.signup': 'Sign Up',
    
    'signup.title': 'Join Neighbourly',
    'signup.subtitle': 'Create an account to get started.',
    'signup.button': 'Sign Up',
    'signup.has_account': 'Already have an account?',
    'signup.login': 'Login',

    'setup_profile.title': 'Setup Your Profile',
    'setup_profile.subtitle': 'This information will be visible to your neighbours.',
    'setup_profile.name': 'Full Name',
    'setup_profile.flat': 'Flat/House Number',
    'setup_profile.mobile': 'Mobile Number',
    'setup_profile.society_code': 'Society Invite Code',
    'setup_profile.society_name': 'New Society Name',
    'setup_profile.language': 'Preferred Language',
    'setup_profile.button': 'Complete Setup',
    'setup_profile.join_society': 'Join a Society',
    'setup_profile.create_society': 'Create a Society',
    'setup_profile.create_society_button': 'Create Society',


    // Sidebar
    'nav.home': 'Home',
    'nav.my_requests': 'My Requests',
    'nav.leaderboard': 'Leaderboard',
    'nav.profile': 'Profile',
    'nav.logout': 'Logout',
    'nav.facilities': 'Facilities',
    'nav.history': 'History',

    // Home
    'home.title': 'Community Requests',
    'home.create_request': 'Request Help',

    // Post
    'post.category': 'Category',
    'post.urgency': 'Urgency',
    'post.status': 'Status',
    'post.posted_by': 'Posted by',
    'post.accept_help': 'Accept Help',
    'post.view_chat': 'View Chat',
    'post.mark_complete': 'Mark as Complete',
    'post.task_completed': 'Task Completed',
    'post.rate_volunteer': 'Rate Volunteer',

    'create_request.title': 'Create a Help Request',
    'create_request.request_title': 'Request Title',
    'create_request.description': 'Description',

    // My Requests
    'my_requests.created_by_me': 'Created By Me',
    'my_requests.im_helping': "I'm Helping",

    // Profile
    'profile.title': 'My Profile',
    'profile.points': 'Points',
    'profile.edit_profile': 'Edit Profile',

    // Chat
    'chat.input_placeholder': 'Type a message...',
    'chat.send': 'Send',
    'chat.translation_notice': 'Translated from',
  },
  hi: {
    'app.name': 'नेबरली',
    'button.submit': 'सबमिट करें',
    'button.save': 'सहेजें',
    'button.cancel': 'रद्द करें',
    'button.create': 'बनाएं',

    'login.title': 'वापसी पर स्वागत है!',
    'login.subtitle': 'अपने पड़ोसियों की मदद के लिए साइन इन करें।',
    'login.email': 'ईमेल',
    'login.password': 'पासवर्ड',
    'login.button': 'लॉग इन करें',
    'login.no_account': 'खाता नहीं है?',
    'login.signup': 'साइन अप करें',

    'signup.title': 'नेबरली से जुड़ें',
    'signup.subtitle': 'शुरू करने के लिए एक खाता बनाएं।',
    'signup.button': 'साइन अप करें',
    'signup.has_account': 'पहले से ही एक खाता है?',
    'signup.login': 'लॉग इन करें',

    'setup_profile.title': 'अपनी प्रोफाइल सेटअप करें',
    'setup_profile.subtitle': 'यह जानकारी आपके पड़ोसियों को दिखाई देगी।',
    'setup_profile.name': 'पूरा नाम',
    'setup_profile.flat': 'फ्लैट/मकान नंबर',
    'setup_profile.mobile': 'मोबाइल नंबर',
    'setup_profile.society_code': 'सोसायटी आमंत्रण कोड',
    'setup_profile.society_name': 'नई सोसायटी का नाम',
    'setup_profile.language': 'पसंदीदा भाषा',
    'setup_profile.button': 'सेटअप पूरा करें',
    'setup_profile.join_society': 'सोसायटी में शामिल हों',
    'setup_profile.create_society': 'एक सोसायटी बनाएं',
    'setup_profile.create_society_button': 'सोसायटी बनाएं',
    
    'nav.home': 'होम',
    'nav.my_requests': 'मेरे अनुरोध',
    'nav.leaderboard': 'लीडरबोर्ड',
    'nav.profile': 'प्रोफ़ाइल',
    'nav.logout': 'लॉग आउट',
    'nav.facilities': 'सुविधाएं',
    'nav.history': 'इतिहास',

    'home.title': 'सामुदायिक अनुरोध',
    'home.create_request': 'मदद का अनुरोध करें',

    'post.category': 'श्रेणी',
    'post.urgency': 'तत्काल आवश्यकता',
    'post.status': 'स्थिति',
    'post.posted_by': 'द्वारा पोस्ट किया गया',
    'post.accept_help': 'मदद स्वीकार करें',
    'post.view_chat': 'चैट देखें',
    'post.mark_complete': 'पूर्ण के रूप में चिह्नित करें',
    'post.task_completed': 'कार्य पूरा हुआ',
    'post.rate_volunteer': 'स्वयंसेवक को रेट करें',

    'create_request.title': 'एक मदद अनुरोध बनाएँ',
    'create_request.request_title': 'अनुरोध शीर्षक',
    'create_request.description': 'विवरण',

    'my_requests.created_by_me': 'मेरे द्वारा बनाए गए',
    'my_requests.im_helping': 'मैं मदद कर रहा हूँ',

    'profile.title': 'मेरी प्रोफ़ाइल',
    'profile.points': 'अंक',
    'profile.edit_profile': 'प्रोफ़ाइल संपादित करें',

    'chat.input_placeholder': 'एक संदेश टाइप करें...',
    'chat.send': 'भेजें',
    'chat.translation_notice': 'से अनुवादित',
  },
  te: {
    'app.name': 'నైబర్లీ',
    'button.submit': 'సమర్పించు',
    'button.save': 'సేవ్ చేయి',
    'button.cancel': 'రద్దు చేయి',
    'button.create': 'సృష్టించు',

    'login.title': ' తిరిగి స్వాగతం!',
    'login.subtitle': 'మీ పొరుగువారికి సహాయం చేయడానికి సైన్ ఇన్ చేయండి.',
    'login.email': 'ఇమెయిల్',
    'login.password': 'పాస్‌వర్డ్',
    'login.button': 'లాగిన్',
    'login.no_account': 'ఖాతా లేదా?',
    'login.signup': 'సైన్ అప్ చేయండి',

    'signup.title': 'నైబర్లీలో చేరండి',
    'signup.subtitle': 'ప్రారంభించడానికి ఒక ఖాతాను సృష్టించండి.',
    'signup.button': 'సైన్ అప్ చేయండి',
    'signup.has_account': 'ఇప్పటికే ఖాతా ఉందా?',
    'signup.login': 'లాగిన్',

    'setup_profile.title': 'మీ ప్రొఫైల్‌ను సెటప్ చేయండి',
    'setup_profile.subtitle': 'ఈ సమాచారం మీ పొరుగువారికి కనిపిస్తుంది.',
    'setup_profile.name': 'పూర్తి పేరు',
    'setup_profile.flat': 'ఫ్లాట్/ఇంటి నంబర్',
    'setup_profile.mobile': 'మొబైల్ నంబర్',
    'setup_profile.society_code': 'సొసైటీ ఆహ్వాన కోడ్',
    'setup_profile.society_name': 'కొత్త సొసైటీ పేరు',
    'setup_profile.language': 'ప్రాధాన్య భాష',
    'setup_profile.button': 'సెటప్ పూర్తి చేయండి',
    'setup_profile.join_society': 'సొసైటీలో చేరండి',
    'setup_profile.create_society': 'సొసైటీని సృష్టించండి',
    'setup_profile.create_society_button': 'సొసైటీని సృష్టించండి',

    'nav.home': 'హోమ్',
    'nav.my_requests': 'నా అభ్యర్థనలు',
    'nav.leaderboard': 'లీడర్‌బోర్డ్',
    'nav.profile': 'ప్రొఫైల్',
    'nav.logout': 'లాగ్ అవుట్',
    'nav.facilities': 'సౌకర్యాలు',
    'nav.history': 'చరిత్ర',
    
    'home.title': 'సంఘం అభ్యర్థనలు',
    'home.create_request': 'సహాయం అభ్యర్థించండి',

    'post.category': 'వర్గం',
    'post.urgency': 'అత్యవసరం',
    'post.status': 'స్థితి',
    'post.posted_by': 'పోస్ట్ చేసిన వారు',
    'post.accept_help': 'సహాయాన్ని అంగీకరించండి',
    'post.view_chat': 'చాట్ చూడండి',
    'post.mark_complete': 'పూర్తయినట్లుగా గుర్తించండి',
    'post.task_completed': 'పని పూర్తయింది',
    'post.rate_volunteer': 'వాలంటీర్‌ను రేట్ చేయండి',

    'create_request.title': 'సహాయ అభ్యర్థనను సృష్టించండి',
    'create_request.request_title': 'అభ్యర్థన శీర్షిక',
    'create_request.description': 'వివరణ',
    
    'my_requests.created_by_me': 'నా ద్వారా సృష్టించబడినవి',
    'my_requests.im_helping': 'నేను సహాయం చేస్తున్నాను',

    'profile.title': 'నా ప్రొఫైల్',
    'profile.points': 'పాయింట్లు',
    'profile.edit_profile': 'ప్రొఫైల్‌ను సవరించండి',
    
    'chat.input_placeholder': 'సందేశాన్ని టైప్ చేయండి...',
    'chat.send': 'పంపు',
    'chat.translation_notice': 'నుండి అనువదించబడింది',
  },
};
