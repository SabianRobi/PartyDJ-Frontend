import { useAppSelector } from "#/redux/hooks";
import { env } from "#/env";
import type { HTMLProps } from "react";
import { FaGithub } from "react-icons/fa6";

type FooterProps = HTMLProps<HTMLDivElement>;

const Footer = (props: FooterProps) => {
  const currentYear = new Date().getFullYear();
  const appVersion = env.appVersion;
  const backendVersion = useAppSelector((state) => state.backend.info?.build.version);

  return (
    <div {...props} className={"flex-initial text-center bg-primary text-lightText/50 text-xs p-2 py-4 " + props.className}>

      <div className="flex items-center justify-between gap-4 text-foreground/60">
        <div className="flex flex-col text-start">
          <p>FE: {appVersion ? `v${appVersion}` : "unknown"}</p>
          <p>BE: {backendVersion ? `v${backendVersion}` : "unknown"}</p>
        </div>
        <div>
          <p className="text-center">
            &copy; {currentYear} <a href="/">
              PartyDJ
            </a>. All rights reserved.
          </p>
        </div>
        <div><a href="https://github.com/SabianRobi/PartyDJ-Frontend" target="_blank" className="text-xl">
          <FaGithub />
        </a>
        </div>
      </div>
    </div>
  );
}

export default Footer;
