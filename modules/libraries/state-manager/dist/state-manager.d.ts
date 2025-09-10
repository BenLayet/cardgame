export declare class StateManager {
    private readonly rootComponent;
    notifying: boolean;
    cycleEvents: any[];
    state: any;
    eventListeners: any[];
    effects: any[];
    rootComponentListeners: any[];
    constructor(rootComponent: any);
    getRootVM(): any;
    addRootVMChangedListener(onRootVMChanged: any): void;
    removeRootVMChangedListener(onRootVMChanged: any): void;
    addEffect: (effect: any) => void;
    removeEffect: (effect: any) => void;
    processEffects(event: any, previousState: any): void;
    addEventListener: (onEventOccurred: any) => void;
    removeEventListener: (onEventOccurred: any) => void;
    notifyEventOccurred(event: any, previousState: any): void;
    detectCycle(event: any): void;
    dispatch: (event: any) => void;
    forwardEvent(event: any): void;
}
