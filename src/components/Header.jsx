import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBankStore } from '../store/useBankStore';

export function Header() {
  const { pathname } = useLocation();
  const { setOnlineModal, openOrderModal } = useBankStore();

  const navItems = [
    { path: '/varker', label: 'Վարկեր' },
    { path: '/qarter', label: 'Քարտեր' },
    { path: '/avandner', label: 'Ավանդներ' },
    { path: '/hashivner', label: 'Հաշիվներ' },
    { path: '/poxancumner', label: 'Փոխանցումներ' },
  ];

  const handleQuickAppChange = (e) => {
    const val = e.target.value;
    if (val !== 'online-apps') {
      openOrderModal(val);
      e.target.value = 'online-apps';
    }
  };

