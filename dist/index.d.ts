interface InitType {
    app_id: string;
    user_id?: string;
    email?: string;
    name?: string;
    [key: string]: any;
}
interface GistSettings {
    app_id: string;
}

declare global {
    interface Window {
        gist: any;
        gistSettings?: GistSettings;
    }
}
declare const removeAllGistEventListeners: () => void;
declare const configureGlobalCleanup: (enable: boolean) => void;
declare const Gist: (props: InitType) => void;

declare const trackEvent: (...args: any[]) => void;
declare const trackPageView: (...args: any[]) => void;
declare const gistIdentify: (...args: any[]) => void;
declare const shutdown: () => void;
declare const hide: () => void;
declare const show: () => void;
declare const open: () => void;
declare const close: () => void;
declare const showLauncher: () => void;
declare const hideLauncher: () => void;
declare const chat: (layout: "sidebar" | "standard") => void;
declare const navigate: (route: string, text?: string) => void;
declare const trigger: (type: string, id: string) => void;
declare const openArticle: (id: string, layout: "sidebar" | "standard") => void;
declare const openNewConversation: (message: string) => void;
declare const onUnreadCountChange: (callback: Function) => () => void;
declare const onChatReady: (callback: Function) => () => void;
declare const onMessengerOpened: (callback: Function) => () => void;
declare const onMessengerClosed: (callback: Function) => () => void;
declare const onConversationStarted: (callback: Function) => () => void;
declare const onConversationOpened: (callback: Function) => () => void;
declare const onConversationFeedback: (callback: Function) => () => void;
declare const onMessageSent: (callback: Function) => () => void;
declare const onMessageReceived: (callback: Function) => () => void;
declare const onEmailCaptured: (callback: Function) => () => void;
declare const onGDPRClicked: (callback: Function) => () => void;
declare const onMeetingRequested: (callback: Function) => () => void;
declare const onMeetingBooked: (callback: Function) => () => void;
declare const onTriggeredMessageFired: (callback: Function) => () => void;
declare const onTriggeredMessageClicked: (callback: Function) => () => void;
declare const onTriggeredMessageDismissed: (callback: Function) => () => void;
declare const onChatbotFired: (callback: Function) => () => void;
declare const onChatbotButtonClicked: (callback: Function) => () => void;
declare const onArticleViewed: (callback: Function) => () => void;
declare const onArticleSearched: (callback: Function) => () => void;
declare const onArticleFeedback: (callback: Function) => () => void;

export { Gist, chat, close, configureGlobalCleanup, Gist as default, gistIdentify, hide, hideLauncher, navigate, onArticleFeedback, onArticleSearched, onArticleViewed, onChatReady, onChatbotButtonClicked, onChatbotFired, onConversationFeedback, onConversationOpened, onConversationStarted, onEmailCaptured, onGDPRClicked, onMeetingBooked, onMeetingRequested, onMessageReceived, onMessageSent, onMessengerClosed, onMessengerOpened, onTriggeredMessageClicked, onTriggeredMessageDismissed, onTriggeredMessageFired, onUnreadCountChange, open, openArticle, openNewConversation, removeAllGistEventListeners, show, showLauncher, shutdown, trackEvent, trackPageView, trigger };
