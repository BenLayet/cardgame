export declare const getStateAtPath: (globalState: any, componentPath: string[]) => any;
export declare const getOwnStateAtPath: (globalState: any, componentPath: string[]) => Record<string, unknown>;
export declare const getChildrenAtPath: (globalState: any, componentPath: string[]) => Record<string, any>;
export declare const writeStateAtPath: (globalState: any, componentPath: string[], localState: Record<string, unknown>) => any;
