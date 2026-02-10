import React from 'react';

export enum PageView {
  HOME = 'HOME',
  ABOUT = 'ABOUT',
  SERVICES = 'SERVICES',
  CONTACT = 'CONTACT'
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface TeamMember {
  role: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
  feedback?: 'up' | 'down';
}

export interface BookingDetails {
  fullName: string;
  email: string;
  service: string;
  date: string;
  time: string;
}