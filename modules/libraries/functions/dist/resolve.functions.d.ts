export type Provider<T = any> = (resolved: Record<string, any>) => T | Promise<T>;
export type Providers = Record<string, Provider>;
export declare function resolve<T extends Providers>(providers: T): Promise<{
    [K in keyof T]: T[K] extends Provider<infer R> ? R : any;
}>;
