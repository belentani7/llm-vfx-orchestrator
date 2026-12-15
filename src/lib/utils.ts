/**
 * Compatibilidad: reexporta cn() desde los componentes a11y.
 * Evita depender de clsx/tailwind-merge cuando no están instalados.
 */
export { cn, type ClassValue } from './a11y-components/utils/cn';
