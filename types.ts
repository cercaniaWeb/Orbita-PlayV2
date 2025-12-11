/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

export type Role = 'admin' | 'mayorista' | 'cliente';

export interface Product {
  id: number;
  name: string;
  priceClient: number;
  priceWholesaler: number;
  category: string;
  badge?: string | null;
  features?: string[];
  iconLetter?: string;
  image?: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export type ViewState = 'dashboard' | 'store' | 'clients' | 'users' | 'accounts' | 'support' | 'report';

export interface Asset {
  mimeType: string;
  data: string;
}

export interface PlacedLayer {
  x: number;
  y: number;
  scale: number;
}

export interface CartItem extends Product {
  quantity: number;
  finalPrice: number;
}

export type PaymentMethod = 'balance' | 'card' | 'transfer' | 'oxxo';

export type TicketStatus = 'en_revision' | 'en_proceso' | 'atendido';

export interface Ticket {
  id: string;
  user_id: string;
  status: TicketStatus;
  reason: string;
  credentials?: string; // Stored as JSON string or text
  profile_name?: string;
  error_code?: string;
  image_url?: string;
  observations?: string;
  created_at: string;
}