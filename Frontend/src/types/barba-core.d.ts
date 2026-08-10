declare module "@barba/core" {
  export interface ITransitionPage {
    namespace: string;
    container: Element;
    url: { href: string; path: string };
  }

  export interface ITransitionData {
    current: ITransitionPage;
    next: ITransitionPage;
    trigger: Element | string;
  }

  export interface ITransition {
    name?: string;
    leave?: (data: ITransitionData) => void | Promise<void>;
    enter?: (data: ITransitionData) => void | Promise<void>;
    once?: (data: ITransitionData) => void | Promise<void>;
  }

  export interface IBarbaOptions {
    transitions?: ITransition[];
    views?: unknown[];
    debug?: boolean;
  }

  interface IBarba {
    init(options: IBarbaOptions): void;
    destroy(): void;
    go(url: string): void;
  }

  const barba: IBarba;
  export default barba;
}
