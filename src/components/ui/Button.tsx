import { cn } from "@/lib/cn";
export type ButtonAppearance = "solid" | "outline" | "ghost";
export type ButtonTone = "light" | "dark";
type Common = { children: React.ReactNode; className?: string; appearance?: ButtonAppearance; tone?: ButtonTone };
type AsButton = Common & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = Common & React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
export type ButtonProps = AsButton | AsLink;
export function Button(props: ButtonProps) {
  if ("href" in props && props.href) {
    const { href, children, className, appearance = "solid", tone = "dark", ...rest } = props;
    return <a href={href} className={cn("site-button", className)} data-appearance={appearance} data-tone={tone} {...rest}>{children}</a>;
  }
  const { children, className, appearance = "solid", tone = "dark", type = "button", ...rest } = props as AsButton;
  return <button type={type} className={cn("site-button", className)} data-appearance={appearance} data-tone={tone} {...rest}>{children}</button>;
}
