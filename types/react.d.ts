import 'react'

declare module 'react' {
    interface ButtonHTMLAttributes<T> {
        command?: string;
        commandFor?: string;
        popoverTarget?: string;
        popoverTargetAction?: 'toggle' | 'show' | 'hide';
    }
}

declare namespace React {
  interface HTMLAttributes<T> {
    popover?: string;
    popoverTarget?: string;
    popoverTargetAction?: string;
  }
}
