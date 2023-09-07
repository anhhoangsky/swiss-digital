'use client';

import Link from 'next/link';
import * as React from 'react';

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { ROUTE } from '@/types';

const Navbar = () => {
  return (
    <NavigationMenu>
      <NavigationMenuList className="flex-col md:flex-row">
        <NavigationMenuItem>
          <Link href={ROUTE.PORTFOLIO} legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>Portfolio</NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href={ROUTE.TOKEN_LISTING} legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>Token Listing</NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <Link href={ROUTE.NEWS} legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>News</NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <Link href={ROUTE.TRANSACTION_HISTORY} legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>Transaction History</NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export default Navbar;
