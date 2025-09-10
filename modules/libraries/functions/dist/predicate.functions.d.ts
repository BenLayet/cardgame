export declare const not: <T extends any[]>(predicate: (...args: T) => boolean) => (...args: T) => boolean;
export declare const or: <T extends any[]>(...predicates: ((...args: T) => boolean)[]) => (...args: T) => boolean;
export declare const and: <T extends any[]>(...predicates: ((...args: T) => boolean)[]) => (...args: T) => boolean;
