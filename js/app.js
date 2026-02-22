let dealRotationInterval;

function renderTopBar() {
  const topBar = document.createElement('div');
  topBar.className = 'text-xs py-2 overflow-hidden';
  topBar.style.backgroundColor = storeConfig.theme.topBarBg;
  topBar.style.color = storeConfig.theme.topBarText;

  topBar.innerHTML = `
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex items-center justify-center gap-2">
        <span class="font-bold mr-2 hidden md:inline shrink-0">
          ${storeConfig.brandName.toUpperCase()} DEALS
        </span>

        <div class="hidden xl:flex items-center gap-4 overflow-x-auto">
          ${storeConfig.deals.map((deal, idx) => `
            <div class="flex items-center shrink-0">
              <span class="font-semibold" style="color: ${storeConfig.theme.topBarHighlight}">
                ${deal.highlight}
              </span>
              <span class="ml-1 opacity-70">${deal.text}</span>
              ${idx < storeConfig.deals.length - 1 ? '<span class="mx-3 opacity-30">|</span>' : ''}
            </div>
          `).join('')}
        </div>

        <div class="xl:hidden flex items-center justify-center">
          <span id="mobile-deal-highlight" class="font-semibold" style="color: ${storeConfig.theme.topBarHighlight}">
            ${storeConfig.deals[0]?.highlight}
          </span>
          <span id="mobile-deal-text" class="ml-1 opacity-70">
            ${storeConfig.deals[0]?.text}
          </span>
        </div>

        <button class="ml-4 opacity-60 hover:opacity-100 text-xs hidden md:inline shrink-0">
          See All
        </button>
      </div>
    </div>
  `;

  return topBar;
}

function startDealRotation() {
  if (storeConfig.deals.length <= 1) return;

  let activeIndex = 0;
  dealRotationInterval = setInterval(() => {
    activeIndex = (activeIndex + 1) % storeConfig.deals.length;
    const highlightEl = document.getElementById('mobile-deal-highlight');
    const textEl = document.getElementById('mobile-deal-text');
    if (highlightEl && textEl) {
      highlightEl.textContent = storeConfig.deals[activeIndex]?.highlight || '';
      textEl.textContent = storeConfig.deals[activeIndex]?.text || '';
    }
  }, 4000);
}

function renderStoreHeader() {
  const header = document.createElement('header');
  header.className = 'border-b border-gray-100';
  header.style.backgroundColor = storeConfig.theme.headerBg;
  header.style.color = storeConfig.theme.headerText;

  header.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 py-3">
      <div class="flex items-center justify-between gap-4">
        <button class="lg:hidden p-2 touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center" id="mobile-menu-btn">
          <svg id="menu-icon" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          <svg id="close-icon" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>

        <a href="index.html" class="flex items-center gap-2 shrink-0">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm" style="background-color: ${storeConfig.theme.primaryColor}">
            ${storeConfig.brandName.charAt(0)}
          </div>
          <span class="text-xl font-semibold tracking-tight" style="color: ${storeConfig.theme.headerText}">
            ${storeConfig.brandName}
          </span>
        </a>

        <div class="hidden lg:flex flex-1 max-w-xl mx-4">
          <div class="relative w-full">
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input type="text" placeholder="Search ${storeConfig.brandName}..." class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-sm focus:border-gray-400 focus:ring-0 focus:outline-none">
          </div>
        </div>

        <div class="flex items-center gap-1 sm:gap-2 md:gap-4 shrink-0">
          <div class="hidden lg:flex items-center gap-2 border border-gray-300 rounded px-3 py-1.5">
            <span class="text-xs text-gray-600 whitespace-nowrap">
              Shop more<br/>at ${storeConfig.brandName}
            </span>
            <button class="text-white text-xs px-4 py-1 h-7 rounded-sm touch-manipulation" style="background-color: ${storeConfig.theme.primaryColor}">
              Sign In
            </button>
          </div>

          <button class="lg:hidden p-2 touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center">
            <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
          </button>

          <a href="cart.html" class="relative p-2 touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>
            <span id="cart-badge" class="absolute -top-0.5 -right-0.5 text-white text-[10px] min-w-[16px] h-4 rounded-full flex items-center justify-center px-1" style="background-color: ${storeConfig.theme.primaryColor}; display: none;">
              0
            </span>
          </a>
        </div>
      </div>

      <div class="lg:hidden mt-3">
        <div class="relative w-full">
          <svg class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input type="text" placeholder="Search ${storeConfig.brandName}..." class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-sm focus:outline-none">
        </div>
      </div>
    </div>
  `;

  return header;
}

function renderStoreNavigation() {
  const nav = document.createElement('nav');
  nav.className = 'bg-white border-b border-gray-200';

  nav.innerHTML = `
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex items-center overflow-x-auto scrollbar-hide">
        <button class="p-3 hover:bg-gray-100 shrink-0 touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>

        <div class="flex items-center gap-1">
          ${storeConfig.navItems.map((item, idx) => `
            <a href="${item.href}" class="whitespace-nowrap px-2 py-3 text-sm hover:underline shrink-0 touch-manipulation min-h-[44px] flex items-center ${item.sale ? 'font-semibold' : 'text-gray-800'}" ${item.sale ? `style="color: ${storeConfig.theme.primaryColor}"` : ''}>
              ${item.name}
            </a>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  return nav;
}

function renderStoreFooter() {
  const footer = document.createElement('footer');
  footer.style.backgroundColor = storeConfig.theme.footerBg;
  footer.style.color = storeConfig.theme.footerText;

  const footerLinks = {
    "Customer Service": [
      "Help Center",
      "Order Lookup",
      "Returns & Exchanges",
      "Shipping Info",
      "Contact Us"
    ],
    [`About ${storeConfig.brandName}`]: [
      "Our Story",
      "Careers",
      "Press",
      "Sustainability"
    ],
    "Quick Links": [
      "Gift Cards",
      "Store Locator",
      "Rewards Program",
      "Mobile App"
    ]
  };

  footer.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 py-10">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        ${Object.entries(footerLinks).map(([title, links]) => `
          <div>
            <h4 class="font-semibold text-sm mb-4">${title}</h4>
            <ul class="space-y-2">
              ${links.map(link => `
                <li>
                  <a href="#" class="text-xs opacity-60 hover:opacity-100 transition-opacity">
                    ${link}
                  </a>
                </li>
              `).join('')}
            </ul>
          </div>
        `).join('')}

        <div>
          <h4 class="font-semibold text-sm mb-4">Stay Connected</h4>
          <p class="text-xs opacity-60 mb-4">
            Sign up for exclusive deals and updates from ${storeConfig.brandName}.
          </p>
          <button class="w-full border px-4 py-2 text-sm transition-colors mb-4" style="border-color: ${storeConfig.theme.footerText}">
            Sign Up
          </button>
          <div class="flex items-center gap-3 mt-4">
            <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity" style="background-color: ${storeConfig.theme.footerText}20">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity" style="background-color: ${storeConfig.theme.footerText}20">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity" style="background-color: ${storeConfig.theme.footerText}20">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="border-t" style="border-color: ${storeConfig.theme.footerText}15">
      <div class="max-w-7xl mx-auto px-4 py-4">
        <p class="text-center text-xs opacity-50">
          &copy; 2026 ${storeConfig.brandName}. All rights reserved. This is a demo storefront.
        </p>
      </div>
    </div>
  `;

  return footer;
}

function initializeCommonComponents() {
  const headerContainer = document.getElementById('site-header');
  if (headerContainer) {
    headerContainer.appendChild(renderTopBar());
    headerContainer.appendChild(renderStoreHeader());
    headerContainer.appendChild(renderStoreNavigation());
    startDealRotation();
  }

  const footerContainer = document.getElementById('site-footer');
  if (footerContainer) {
    footerContainer.appendChild(renderStoreFooter());
  }

  CartStore.updateBadge();
}

document.addEventListener('DOMContentLoaded', initializeCommonComponents);
