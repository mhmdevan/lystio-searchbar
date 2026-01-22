'use client';

/* eslint-disable @next/next/no-img-element */
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ChevronDown, Heart } from 'lucide-react';

import { SearchBar } from '@/features/search-bar/ui';
import { HeaderBelowSkeleton } from './HeaderBelowSkeleton';
import { cx } from '@/shared/utils/cx';
import { HeaderFiltersBar } from './HeaderFiltersBar';

type User = {
    name: string;
    avatarUrl?: string;
};

type Props = {
    user?: User | null; 
    searchLoading?: boolean;
};

function AvatarCircle({ name, avatarUrl }: { name: string; avatarUrl?: string }) {
    const src = avatarUrl?.trim() ? avatarUrl : '/user1.png';
    return <img src={src} alt={name} className="h-8 w-8 rounded-full object-cover" draggable={false} />;
}

function ListFromButton() {
    return (
        <button
            type="button"
            className="h-10 rounded-full border border-[#EEE7FF] bg-white px-4 text-sm font-medium text-neutral-900 hover:bg-[#F7F7FD]"
        >
            <span>List from </span>
            <span className="inline-flex items-start">
                <span className="leading-none">0</span>
                <sup className="ml-0.5 -translate-y-[1px] text-[10px] leading-none">€</sup>
            </span>
        </button>
    );
}

function LanguageButton() {
    return (
        <button
            type="button"
            className={cx('flex h-10 w-10 items-center justify-center rounded-full bg-white', 'hover:bg-[#F7F7FD]')}
            aria-label="Language"
        >
            <Image src="/Language.png" alt="Language" width={18} height={18} priority />
        </button>
    );
}

function LoginButton({ onClick }: { onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="h-10 whitespace-nowrap rounded-full px-4 text-sm font-medium text-neutral-900 hover:bg-[#F7F7FD]"
        >
            Login
        </button>
    );
}

function HeartButton({ count }: { count: number }) {
    return (
        <button
            type="button"
            className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white hover:bg-[#F7F7FD]"
            aria-label="Favorites"
        >
            <Heart className="h-[18px] w-[18px] text-black" strokeWidth={2} />

            {/* Badge: pinned to the icon corner/border */}
            <span
                className={cx(
                    'absolute right-0 top-0',
                    'translate-x-1/2 -translate-y-1/2',
                    'flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1',
                    'text-[10px] font-semibold text-white',
                    'border-2 border-white', // makes it look like it sits on top of the border
                )}
            >
                {count}
            </span>
        </button>
    );
}

function UserMenu({ user }: { user: User }) {
    return (
        <button
            type="button"
            className="flex h-10 items-center gap-2 rounded-full px-2 hover:bg-[#F7F7FD]"
            aria-label="User menu"
        >
            <ChevronDown className="h-[16px] w-[16px] text-neutral-800" strokeWidth={2} />
            <AvatarCircle name={user.name} avatarUrl={user.avatarUrl} />
            <span className="text-sm font-medium text-neutral-900">{user.name}</span>
        </button>
    );
}

function LoggedInRightArea({ user }: { user: User }) {
    return (
        <div className="flex items-center gap-2 whitespace-nowrap">
            <ListFromButton />
            <HeartButton count={21} />
            <LanguageButton />
            <UserMenu user={user} />
        </div>
    );
}

function LoggedOutRightArea({ onLogin }: { onLogin: () => void }) {
    return (
        <div className="flex items-center gap-2 whitespace-nowrap">
            <ListFromButton />
            <LanguageButton />
            <LoginButton onClick={onLogin} />
        </div>
    );
}

export function AppHeader({ user = null, searchLoading = false }: Props) {
    // Demo: click Login => becomes logged in
    const [currentUser, setCurrentUser] = useState<User | null>(user);
    const [headerLoading, setHeaderLoading] = useState<boolean>(searchLoading);

    useEffect(() => {
        setHeaderLoading(searchLoading);
        if (!searchLoading) return;

        const t = window.setTimeout(() => setHeaderLoading(false), 1000);
        return () => window.clearTimeout(t);
    }, [searchLoading]);

    useEffect(() => {
        setCurrentUser(user);
    }, [user]);

    const handleLogin = () => {
        setCurrentUser({ name: 'Jakob', avatarUrl: '/user1.png' });
    };

    return (
        <>
            <header className="w-full border-b border-[#EEE7FF] bg-white">
                <div className="w-full px-4">
                    <div className="flex h-16 items-center gap-3">
                        {/* Left */}
                        <div className="flex flex-shrink-0 items-center">
                            <div className="relative h-7 w-[92px] translate-y-[3px]">
                                <Image src="/logo.png" alt="Lystio" fill className="object-contain" priority />
                            </div>
                        </div>

                        {/* Center */}
                        <div className="flex min-w-0 flex-1 justify-center px-2">
                            <div className="w-full max-w-[548px] min-w-0">
                                <SearchBar loading={searchLoading} />
                            </div>
                        </div>

                        {/* Right */}
                        <div className="flex flex-shrink-0 items-center">
                            {currentUser ? <LoggedInRightArea user={currentUser} /> : <LoggedOutRightArea onLogin={handleLogin} />}
                        </div>
                    </div>
                </div>
            </header>

            {headerLoading ? <HeaderBelowSkeleton /> : <HeaderFiltersBar />}

        </>
    );
}
