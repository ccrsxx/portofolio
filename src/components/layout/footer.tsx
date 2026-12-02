import { UnstyledLink } from '@/components/link/unstyled-link';
import { Tooltip } from '@/components/ui/tooltip';
import type { JSX } from 'react';
import type { IconType } from 'react-icons';
import { FaLinkedin } from 'react-icons/fa6';
import { SiDiscord, SiGithub, SiGmail, SiX } from 'react-icons/si';

export function Footer(): JSX.Element {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='main-border layout mt-12 grid gap-8 border-0 border-t pb-2'>
      <nav className='mt-6'>
        <ul className='flex flex-wrap justify-center gap-x-8 gap-y-4'>
          {footerLinks.map(({ name, href, tip }) => (
            <Tooltip tag='li' tip={tip} key={name}>
              <UnstyledLink
                className='animated-underline peer text-primary text-sm font-medium'
                href={href}
              >
                {name}
              </UnstyledLink>
            </Tooltip>
          ))}
        </ul>
      </nav>
      <section className='text-secondary grid justify-items-center gap-2'>
        <h2 className='font-medium'>Reach me out</h2>
        <nav>
          <ul className='flex gap-4'>
            {socialLinks.map(({ tip, name, href, Icon }) => (
              <Tooltip
                tag='li'
                tip={
                  <>
                    {tip} {name}
                  </>
                }
                key={name}
              >
                <UnstyledLink
                  className='smooth-tab peer hover:text-accent-main grid transition-colors'
                  href={href}
                  aria-label={name}
                >
                  <Icon className='smooth-tab size-6' title={name} />
                </UnstyledLink>
              </Tooltip>
            ))}
          </ul>
        </nav>
      </section>
      <p className='text-muted text-center text-sm'>
        &copy; Risal Amin {currentYear} •{' '}
        <UnstyledLink
          className='smooth-tab hover:text-foreground transition'
          href='https://github.com/ccrsxx/portofolio'
        >
          Got any feedback?
        </UnstyledLink>
      </p>
    </footer>
  );
}

type FooterLink = {
  name: string;
  href: string;
  tip: string | JSX.Element;
};

const footerLinks: FooterLink[] = [
  {
    name: 'Source',
    href: 'https://github.com/ccrsxx/portofolio',
    tip: (
      <>
        This website is <strong>open source!</strong>
      </>
    )
  },
  {
    name: 'Contact',
    href: '/contact',
    tip: 'Contact me directly on my website'
  },
  { name: 'Design', href: '/design', tip: 'risalamin.com color palette' },
  {
    name: 'Statistics',
    href: '/statistics',
    tip: 'Blog & Projects statistics'
  }
];

type SocialLink = { tip: string; name: string; href: string; Icon: IconType };

const socialLinks: SocialLink[] = [
  {
    tip: 'Contact me at',
    name: 'me@risalamin.com',
    href: 'mailto:me@risalamin.com',
    Icon: SiGmail
  },
  {
    tip: "I'm also on",
    name: 'Discord',
    href: 'https://discord.com/users/414304208649453568',
    Icon: SiDiscord
  },
  {
    tip: 'See my other projects on',
    name: 'GitHub',
    href: 'https://github.com/ccrsxx',
    Icon: SiGithub
  },
  {
    tip: 'Find me on',
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/risalamin',
    Icon: FaLinkedin
  },
  { tip: 'Follow me on', name: 'X', href: 'https://x.com/ccrsxx', Icon: SiX }
];
