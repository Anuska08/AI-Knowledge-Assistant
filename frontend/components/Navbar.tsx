'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrainCircuit, Moon, Sun, LayoutDashboard, MessageSquareText, Files, BarChart3 } from 'lucide-react';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Button } from './ui/Button';
import styles from './Navbar.module.css';

export function Navbar() {
  const { theme, toggleTheme } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/chat', label: 'Chat', icon: MessageSquareText },
    { href: '/documents', label: 'Documents', icon: Files },
    { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <header className={cn(styles.navbar, scrolled && styles.scrolled)}>
      <div className={styles.container}>
        <div className={styles.inner}>
          
          <Link href="/" className={styles.brand}>
            <div className={styles.brandIcon}>
              <BrainCircuit size={20} color="white" />
            </div>
            <span>Knowledge AI</span>
          </Link>

          <nav className={styles.nav}>
            {navLinks.map((link) => {
              const isActive = pathname.startsWith(link.href);
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(styles.link, isActive && styles.linkActive)}
                >
                  <Icon size={16} />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <Button variant="ghost" size="icon" onClick={toggleTheme} style={{ borderRadius: '9999px' }}>
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </Button>
            <Link href="/documents" className={styles.uploadBtn}>
              <Button variant="default" style={{ borderRadius: '9999px' }}>
                Upload Document
              </Button>
            </Link>
          </div>
          
        </div>
      </div>
    </header>
  );
}
