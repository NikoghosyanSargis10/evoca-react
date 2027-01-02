import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/varker', label: 'Վարկեր' },
    { path: '/qarter', label: 'Քարտեր' },
    { path: '/avandner', label: 'Ավանդներ' },
    { path: '/hashivner', label: 'Հաշիվներ' },
    { path: '/poxancumner', label: 'Փոխանցումներ' },
  ];

  return (
    <>
      <header className="hidden lg:flex justify-between items-center px-[60px] h-[50px] border-b border-[#ececec] text-[13px] font-semibold bg-white w-full">
        <div className="flex items-center gap-7 h-full">
          <div className="relative h-full flex items-center cursor-pointer">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-[#6400dc]"></div>
            <span className="text-[#6400dc]">Անհատ</span>
          </div>

          <div className="hidden xl:flex items-center gap-6 text-[#555555]">
            <a href="#business" className="hover:text-[#6400dc] transition-colors">Բիզնես</a>
            <span className="cursor-pointer hover:text-[#6400dc] transition-colors">Ակնթարթային վճարումներ</span>
            <span className="cursor-pointer hover:text-[#6400dc] transition-colors">Մեր մասին</span>
            <span className="cursor-pointer hover:text-[#6400dc] transition-colors">Նորություններ</span>
            <span className="cursor-pointer hover:text-[#6400dc] transition-colors">Բլոգ</span>
            <span className="cursor-pointer hover:text-[#6400dc] transition-colors">Կարիերա</span>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <select defaultValue="online-apps" className="text-[13px] text-[#6400dc] font-bold bg-transparent outline-none cursor-pointer">
            <option value="online-apps" className="text-black font-normal">Առցանց հայտեր</option>
            <option value="sme" className="text-black font-normal">ՓՄՁ վարկավորում</option>
            <option value="visa-infinite" className="text-black font-normal">Visa Infinite</option>
            <option value="mc-gold" className="text-black font-normal">MasterCard Gold</option>
            <option value="visa-gold" className="text-black font-normal">Visa Gold</option>
          </select>

          <select defaultValue="contact" className="text-[13px] text-[#6400dc] font-bold bg-transparent outline-none cursor-pointer">
            <option value="contact" className="text-black font-normal">Հետադարձ կապ</option>
            <option value="phone1" className="text-black font-normal">+374 10 605555</option>
            <option value="phone2" className="text-black font-normal">+374 98 205555</option>
            <option value="phone3" className="text-black font-normal">+374 99 605555</option>
            <option value="short" className="text-black font-normal">8444</option>
            <option value="call" className="text-black font-normal">Պատվիրել զանգ</option>
          </select>

          <div className="flex items-center gap-4 ml-2 text-[#1f1f1f]">
            <svg className="w-4 h-4 cursor-pointer hover:text-[#6400dc]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/>
            </svg>
            <svg className="w-4 h-4 cursor-pointer hover:text-[#6400dc]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/>
            </svg>
            <svg className="w-4 h-4 cursor-pointer hover:text-[#6400dc]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
            </svg>
            <svg className="w-4 h-4 cursor-pointer hover:text-[#6400dc]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
            </svg>
            <svg className="w-5 h-5 cursor-pointer hover:text-[#6400dc] ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </div>
        </div>
      </header>

      <nav className="sticky top-0 left-0 w-full h-[70px] z-40 bg-white flex justify-between items-center px-5 lg:px-[60px] shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-8 xl:gap-10">
          <Link to="/" onClick={() => setMobileMenuOpen(false)}>
            <img
              className="w-[130px] sm:w-[145px] block cursor-pointer"
              src="https://upload.wikimedia.org/wikipedia/commons/2/28/Evocabank_logo.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"
              alt="Evocabank Logo"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-6 xl:gap-7 text-[14.5px] font-semibold">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`transition-colors whitespace-nowrap ${
                  pathname === item.path ? 'text-[#6400dc] font-bold' : 'text-[#222222] hover:text-[#6400dc]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a href="#bonds" className="text-[#222222] hover:text-[#6400dc] transition-colors whitespace-nowrap">Արժեթղթեր</a>
            <a href="#salary" className="text-[#222222] hover:text-[#6400dc] transition-colors whitespace-nowrap">EvocaSALARY</a>
            <a href="#touch" className="text-[#222222] hover:text-[#6400dc] transition-colors whitespace-nowrap">EvocaTOUCH</a>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="bg-[#6400dc] hover:bg-[#1a0374] text-white px-5 sm:px-7 py-2 sm:py-2.5 rounded-full text-[13px] sm:text-[14px] font-bold cursor-pointer transition-colors">
            EvocaONLINE
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#1f1f1f] hover:text-[#6400dc] cursor-pointer"
            aria-label="Menu"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden fixed top-[70px] left-0 w-full bg-white z-30 border-b border-gray-200 shadow-xl px-6 py-5 flex flex-col gap-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-[16px] font-semibold py-1.5 border-b border-gray-100 ${
                pathname === item.path ? 'text-[#6400dc] font-bold' : 'text-[#222222]'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a href="#bonds" onClick={() => setMobileMenuOpen(false)} className="text-[16px] font-semibold text-[#222222] py-1.5 border-b border-gray-100">Արժեթղթեր</a>
          <a href="#salary" onClick={() => setMobileMenuOpen(false)} className="text-[16px] font-semibold text-[#222222] py-1.5 border-b border-gray-100">EvocaSALARY</a>
          <a href="#touch" onClick={() => setMobileMenuOpen(false)} className="text-[16px] font-semibold text-[#222222] py-1.5">EvocaTOUCH</a>
        </div>
      )}
    </>
  );
}
