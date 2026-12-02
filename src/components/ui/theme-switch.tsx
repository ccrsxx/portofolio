import { useMounted } from '@/lib/hooks/use-mounted';
import { useTheme } from '@wrksz/themes/client';
import { AnimatePresence, motion, type MotionProps } from 'motion/react';
import type { JSX } from 'react';
import { LuMoon, LuSun } from 'react-icons/lu';

export function ThemeSwitch(): JSX.Element {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  const isDarkMode = theme === 'dark';

  const flipTheme = (): void => setTheme(isDarkMode ? 'light' : 'dark');

  return (
    <button
      className='border-border hover:border-accent-main! hover:text-accent-main 
                 focus-visible:border-accent-main! focus-visible:text-accent-main 
                   relative overflow-hidden rounded-md border p-2 text-lg outline-hidden 
                   transition md:text-xl [&>span]:block'
      type='button'
      onClick={flipTheme}
      aria-label='Toggle theme'
    >
      {mounted ? (
        <AnimatePresence mode='popLayout' initial={false}>
          {isDarkMode ? (
            <motion.span {...moonVariants} key='dark'>
              <LuMoon />
            </motion.span>
          ) : (
            <motion.span {...sunVariants} key='light'>
              <LuSun />
            </motion.span>
          )}
        </AnimatePresence>
      ) : (
        <span className='invisible'>
          <LuSun />
        </span>
      )}
    </button>
  );
}

const variants: MotionProps[] = [
  {
    initial: { x: '50px', y: '25px' },
    animate: { scale: 1, x: 0, y: 0, transition: { duration: 0.8 } },
    exit: { x: '50px', y: '25px', transition: { duration: 0.5 } }
  },
  {
    initial: { x: '-50px', y: '25px' },
    animate: { scale: 1, x: 0, y: 0, transition: { duration: 0.8 } },
    exit: { x: '-50px', y: '25px', transition: { duration: 0.5 } }
  }
];

const [moonVariants, sunVariants] = variants;
