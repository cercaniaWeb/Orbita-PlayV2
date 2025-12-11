/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

export interface Product {
  id: number;
  name: string;
  price: string;
  color: string;
  badge: string | null;
  features: string[];
  iconLetter: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export type ViewState = 'store' | 'clients' | 'users' | 'accounts' | 'support';

export interface Asset {
  mimeType: string;
  data: string;
}

export interface PlacedLayer {
  x: number;
  y: number;
  scale: number;
}