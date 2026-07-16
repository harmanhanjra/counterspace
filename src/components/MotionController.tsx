import { animate, inView, scroll } from 'framer-motion';
import { useEffect } from 'react';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

export default function MotionController() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(reducedMotionQuery).matches;
    if (reducedMotion) return;

    const cleanups: Array<() => void> = [];
    const revealGroups = document.querySelectorAll<HTMLElement>('[data-reveal-group]');

    revealGroups.forEach((group) => {
      const items = group.matches('[data-reveal]')
        ? [group]
        : Array.from(group.querySelectorAll<HTMLElement>('[data-reveal]'));

      items.forEach((item) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(28px)';
      });

      cleanups.push(
        inView(
          group,
          () => {
            const controls = animate(
              items,
              { opacity: 1, y: 0 },
              { duration: 0.65, delay: (index) => index * 0.075, ease: [0.22, 1, 0.36, 1] },
            );
            return () => controls.stop();
          },
          { amount: 0.16, margin: '0px 0px -8% 0px' },
        ),
      );
    });

    const hero = document.querySelector<HTMLElement>('[data-hero-media]');
    const heroImage = hero?.querySelector<HTMLElement>('img');
    if (hero && heroImage) {
      const controls = animate(heroImage, { y: ['-3%', '5%'], scale: [1.05, 1.1] }, { ease: 'linear' });
      cleanups.push(scroll(controls, { target: hero, offset: ['start start', 'end start'] }));
    }

    document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
      const onMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        animate(card, { rotateX: y * -3.5, rotateY: x * 4.5, y: -5 }, { duration: 0.22, ease: 'easeOut' });
      };
      const onLeave = () => animate(card, { rotateX: 0, rotateY: 0, y: 0 }, { duration: 0.35, ease: 'easeOut' });
      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('pointermove', onMove);
        card.removeEventListener('pointerleave', onLeave);
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
