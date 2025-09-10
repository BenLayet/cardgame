export declare const createEvent: ({ payloadShape, eventType, isNewCycle, }: {
    payloadShape?: Record<string, any>;
    eventType: string;
    isNewCycle?: boolean;
}, componentPath: string[], payload: Record<string, any>) => {
    componentPath: string[];
    eventType: string;
    payload: Record<string, any>;
    isNewCycle: boolean;
};
