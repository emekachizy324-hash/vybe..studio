/* ═══════════════════════════════════════
   VYBE — token.js (Professional Token Wallet)
═══════════════════════════════════════ */

// ══ TOKEN WALLET STATE ════════════════════════════════

class TokenWallet {
  constructor() {
    this.balance = 1245.0;
    this.usdRate = 10.00;
    this.portfolioValue = this.balance * this.usdRate;
    this.transactions = [
      {
        id: '8f3a2b1c9d',
        type: 'sent',
        description: 'Transfer to @creator_account',
        amount: -50.00,
        timestamp: Date.now() - 7200000, // 2 hours ago
        status: 'completed',
        hash: '8f3a2b1c9d'
      },
      {
        id: '7c9e4f2a8b',
        type: 'received',
        description: 'Received from @fan_user',
        amount: 100.00,
        timestamp: Date.now() - 86400000, // 1 day ago
        status: 'completed',
        hash: '7c9e4f2a8b'
      },
      {
        id: '5d8b2f9c4a',
        type: 'trade',
        description: 'Token Swap (VYBE → ETH)',
        amount: 0.00,
        timestamp: Date.now() - 345600000, // 4 days ago
        status: 'completed',
        hash: '5d8b2f9c4a'
      },
      {
        id: '3e7f1d6b8c',
        type: 'purchase',
        description: 'Token Purchase',
        amount: -200.00,
        timestamp: Date.now() - 432000000, // 5 days ago
        status: 'completed',
        hash: '3e7f1d6b8c'
      }
    ];
    this.assets = [
      {
        symbol: 'VYBE',
        name: 'VYBE Token',
        balance: 1245.0,
        value: 12450.00,
        change24h: 2.4,
        icon: '💎'
      },
      {
        symbol: 'VYBE-NFT',
        name: 'VYBE Creator NFT',
        balance: 3,
        value: 450.00,
        change24h: 0.0,
        icon: '🎨'
      }
    ];
    this.staking = {
      staked: 500.0,
      rewards: 12.5,
      apy: 12.5,
      lockPeriod: 30
    };
  }

  updateBalance(newBalance) {
    this.balance = newBalance;
    this.portfolioValue = this.balance * this.usdRate;
    this.updateUI();
  }

  addTransaction(type, description, amount, status = 'pending') {
    const transaction = {
      id: this.generateTransactionId(),
      type,
      description,
      amount,
      timestamp: Date.now(),
      status,
      hash: this.generateTransactionId()
    };
    this.transactions.unshift(transaction);
    this.updateBalance(this.balance + amount);
    this.updateUI();
    return transaction;
  }

  generateTransactionId() {
    return Math.random().toString(16).substr(2, 10);
  }

  updateUI() {
    // Update balance display
    const balanceElement = document.getElementById('token-balance');
    if (balanceElement) {
      balanceElement.textContent = this.balance.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    }

    // Update portfolio value
    const portfolioElement = document.querySelector('.balance-primary .balance-amount');
    if (portfolioElement) {
      portfolioElement.textContent = `$${this.portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    // Update transactions list
    this.renderTransactions();
  }

  renderTransactions(filter = 'all') {
    const container = document.querySelector('.transactions-list');
    if (!container) return;

    const filteredTransactions = filter === 'all'
      ? this.transactions
      : this.transactions.filter(tx => tx.type === filter);

    container.innerHTML = filteredTransactions.map(tx => `
      <div class="transaction-row">
        <div class="txn-type">
          <div class="txn-icon ${tx.type}"><i class="fas fa-${this.getTransactionIcon(tx.type)}"></i></div>
        </div>
        <div class="txn-info">
          <div class="txn-description">${tx.description}</div>
          <div class="txn-meta">${this.formatTime(tx.timestamp)} • #${tx.hash}</div>
        </div>
        <div class="txn-amount ${tx.amount >= 0 ? 'positive' : 'negative'}">
          ${tx.amount >= 0 ? '+' : ''}${tx.amount.toFixed(2)} VYBE
        </div>
      </div>
    `).join('');
  }

  getTransactionIcon(type) {
    const icons = {
      sent: 'arrow-up',
      received: 'arrow-down',
      trade: 'exchange-alt',
      purchase: 'shopping-cart'
    };
    return icons[type] || 'circle';
  }

  formatTime(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  }
}

// ══ MODAL MANAGEMENT ════════════════════════════════

class ModalManager {
  constructor() {
    this.activeModal = null;
    this.createModals();
  }

  createModals() {
    // Send Tokens Modal
    this.createSendModal();
    // Receive Tokens Modal
    this.createReceiveModal();
    // Buy Tokens Modal
    this.createBuyModal();
    // Trade Modal
    this.createTradeModal();
    // Staking Modal
    this.createStakingModal();
  }

  createSendModal() {
    const modal = document.createElement('div');
    modal.id = 'send-modal';
    modal.className = 'token-modal hidden';
    modal.innerHTML = `
      <div class="modal-backdrop" onclick="modalManager.closeModal()"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h3>Send VYBE Tokens</h3>
          <button class="modal-close" onclick="modalManager.closeModal()"><i class="fas fa-times"></i></button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Recipient Address or Username</label>
            <input type="text" id="send-recipient" placeholder="@username or wallet address" />
          </div>
          <div class="form-group">
            <label>Amount (VYBE)</label>
            <input type="number" id="send-amount" placeholder="0.00" step="0.01" />
            <div class="amount-helper">
              <span>Available: <strong>${wallet.balance.toFixed(2)} VYBE</strong></span>
              <button class="max-btn" onclick="setMaxAmount()">MAX</button>
            </div>
          </div>
          <div class="form-group">
            <label>Network Fee</label>
            <div class="fee-display">0.001 VYBE ≈ $0.01</div>
          </div>
          <div class="form-group">
            <label>Message (Optional)</label>
            <textarea id="send-message" placeholder="Add a note..." maxlength="100"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" onclick="modalManager.closeModal()">Cancel</button>
          <button class="btn-primary" onclick="processSendTransaction()">Send Tokens</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  createReceiveModal() {
    const modal = document.createElement('div');
    modal.id = 'receive-modal';
    modal.className = 'token-modal hidden';
    modal.innerHTML = `
      <div class="modal-backdrop" onclick="modalManager.closeModal()"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h3>Receive VYBE Tokens</h3>
          <button class="modal-close" onclick="modalManager.closeModal()"><i class="fas fa-times"></i></button>
        </div>
        <div class="modal-body">
          <div class="qr-section">
            <div class="qr-code" id="receive-qr">
              <div class="qr-placeholder">📱<br>QR Code</div>
            </div>
            <p class="qr-desc">Scan this QR code to receive VYBE tokens</p>
          </div>
          <div class="address-section">
            <label>Your VYBE Address</label>
            <div class="address-field">
              <input type="text" id="wallet-address" value="vybe1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z" readonly />
              <button class="copy-btn" onclick="copyAddress()"><i class="fas fa-copy"></i></button>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-primary" onclick="modalManager.closeModal()">Done</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  createBuyModal() {
    const modal = document.createElement('div');
    modal.id = 'buy-modal';
    modal.className = 'token-modal hidden';
    modal.innerHTML = `
      <div class="modal-backdrop" onclick="modalManager.closeModal()"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h3>Buy VYBE Tokens</h3>
          <button class="modal-close" onclick="modalManager.closeModal()"><i class="fas fa-times"></i></button>
        </div>
        <div class="modal-body">
          <div class="payment-methods">
            <div class="method-card active" onclick="selectPaymentMethod('card')">
              <i class="fas fa-credit-card"></i>
              <span>Credit Card</span>
            </div>
            <div class="method-card" onclick="selectPaymentMethod('bank')">
              <i class="fas fa-university"></i>
              <span>Bank Transfer</span>
            </div>
            <div class="method-card" onclick="selectPaymentMethod('crypto')">
              <i class="fab fa-bitcoin"></i>
              <span>Crypto</span>
            </div>
          </div>
          <div class="form-group">
            <label>Amount (USD)</label>
            <input type="number" id="buy-usd-amount" placeholder="100.00" />
          </div>
          <div class="conversion-display">
            <span>You will receive: <strong id="buy-vybe-amount">100.0 VYBE</strong></span>
          </div>
          <div class="form-group">
            <label>Payment Details</label>
            <input type="text" id="card-number" placeholder="Card number" />
            <div class="card-row">
              <input type="text" id="card-expiry" placeholder="MM/YY" />
              <input type="text" id="card-cvc" placeholder="CVC" />
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" onclick="modalManager.closeModal()">Cancel</button>
          <button class="btn-primary" onclick="processBuyTransaction()">Buy Tokens</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  createTradeModal() {
    const modal = document.createElement('div');
    modal.id = 'trade-modal';
    modal.className = 'token-modal hidden';
    modal.innerHTML = `
      <div class="modal-backdrop" onclick="modalManager.closeModal()"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h3>Trade Tokens</h3>
          <button class="modal-close" onclick="modalManager.closeModal()"><i class="fas fa-times"></i></button>
        </div>
        <div class="modal-body">
          <div class="trade-pair">
            <div class="trade-from">
              <label>From</label>
              <select id="trade-from-token">
                <option value="VYBE">VYBE</option>
                <option value="ETH">ETH</option>
                <option value="BTC">BTC</option>
              </select>
              <input type="number" id="trade-from-amount" placeholder="0.00" />
            </div>
            <div class="trade-arrow"><i class="fas fa-arrow-right"></i></div>
            <div class="trade-to">
              <label>To</label>
              <select id="trade-to-token">
                <option value="ETH">ETH</option>
                <option value="BTC">BTC</option>
                <option value="VYBE">VYBE</option>
              </select>
              <input type="number" id="trade-to-amount" placeholder="0.00" readonly />
            </div>
          </div>
          <div class="trade-rate">
            <span>Exchange Rate: <strong id="exchange-rate">1 VYBE = 0.0001 ETH</strong></span>
          </div>
          <div class="trade-fee">
            <span>Trading Fee: <strong>0.1%</strong></span>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" onclick="modalManager.closeModal()">Cancel</button>
          <button class="btn-primary" onclick="processTradeTransaction()">Execute Trade</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  createStakingModal() {
    const modal = document.createElement('div');
    modal.id = 'staking-modal';
    modal.className = 'token-modal hidden';
    modal.innerHTML = `
      <div class="modal-backdrop" onclick="modalManager.closeModal()"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h3>Stake VYBE Tokens</h3>
          <button class="modal-close" onclick="modalManager.closeModal()"><i class="fas fa-times"></i></button>
        </div>
        <div class="modal-body">
          <div class="staking-info">
            <div class="staking-stat">
              <div class="stat-value">${wallet.staking.apy}%</div>
              <div class="stat-label">Annual Percentage Yield</div>
            </div>
            <div class="staking-stat">
              <div class="stat-value">${wallet.staking.lockPeriod} days</div>
              <div class="stat-label">Lock Period</div>
            </div>
            <div class="staking-stat">
              <div class="stat-value">${wallet.staking.rewards.toFixed(2)} VYBE</div>
              <div class="stat-label">Available Rewards</div>
            </div>
          </div>
          <div class="form-group">
            <label>Stake Amount (VYBE)</label>
            <input type="number" id="stake-amount" placeholder="100.00" />
            <div class="amount-helper">
              <span>Available: <strong>${wallet.balance.toFixed(2)} VYBE</strong></span>
            </div>
          </div>
          <div class="staking-terms">
            <p>⚠️ Staked tokens will be locked for ${wallet.staking.lockPeriod} days. Early unstaking may incur penalties.</p>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" onclick="modalManager.closeModal()">Cancel</button>
          <button class="btn-primary" onclick="processStakingTransaction()">Stake Tokens</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('hidden');
      this.activeModal = modalId;
    }
  }

  closeModal() {
    if (this.activeModal) {
      const modal = document.getElementById(this.activeModal);
      if (modal) {
        modal.classList.add('hidden');
      }
      this.activeModal = null;
    }
  }
}

// ══ GLOBAL INSTANCES ════════════════════════════════

const wallet = new TokenWallet();
const modalManager = new ModalManager();

// ══ EVENT HANDLERS ════════════════════════════════

function initiateTransfer() {
  modalManager.showModal('send-modal');
}

function showReceiveModal() {
  modalManager.showModal('receive-modal');
}

function openExchange() {
  modalManager.showModal('trade-modal');
}

function openStaking() {
  modalManager.showModal('staking-modal');
}

function openBuyTokens() {
  modalManager.showModal('buy-modal');
}

function setMaxAmount() {
  const maxAmount = wallet.balance - 0.001; // Reserve for fee
  document.getElementById('send-amount').value = Math.max(0, maxAmount).toFixed(2);
}

function copyAddress() {
  const address = document.getElementById('wallet-address').value;
  navigator.clipboard.writeText(address).then(() => {
    showToast('Address copied to clipboard!');
  });
}

function selectPaymentMethod(method) {
  document.querySelectorAll('.method-card').forEach(card => card.classList.remove('active'));
  event.target.closest('.method-card').classList.add('active');
}

function filterTransactions(filter) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  wallet.renderTransactions(filter);
}

function setPeriod(period) {
  document.querySelectorAll('.period-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  // In a real app, this would update chart data
  showToast(`Switched to ${period} view`);
}

// ══ TRANSACTION PROCESSING ════════════════════════════════

function processSendTransaction() {
  const recipient = document.getElementById('send-recipient').value;
  const amount = parseFloat(document.getElementById('send-amount').value);
  const message = document.getElementById('send-message').value;

  if (!recipient) {
    showToast('Please enter recipient address or username', 'error');
    return;
  }

  if (!amount || amount <= 0) {
    showToast('Please enter a valid amount', 'error');
    return;
  }

  if (amount > wallet.balance) {
    showToast('Insufficient balance', 'error');
    return;
  }

  // Process transaction
  wallet.addTransaction('sent', `Transfer to ${recipient}`, -amount);
  modalManager.closeModal();

  showToast(`Successfully sent ${amount} VYBE to ${recipient}!`);
}

function processBuyTransaction() {
  const usdAmount = parseFloat(document.getElementById('buy-usd-amount').value);

  if (!usdAmount || usdAmount <= 0) {
    showToast('Please enter a valid amount', 'error');
    return;
  }

  const vybeAmount = usdAmount / wallet.usdRate;

  // Simulate purchase
  wallet.addTransaction('purchase', 'Token Purchase', vybeAmount);
  modalManager.closeModal();

  showToast(`Successfully purchased ${vybeAmount.toFixed(2)} VYBE!`);
}

function processTradeTransaction() {
  const fromToken = document.getElementById('trade-from-token').value;
  const toToken = document.getElementById('trade-to-token').value;
  const fromAmount = parseFloat(document.getElementById('trade-from-amount').value);

  if (!fromAmount || fromAmount <= 0) {
    showToast('Please enter a valid amount', 'error');
    return;
  }

  // Simulate trade
  wallet.addTransaction('trade', `Token Swap (${fromToken} → ${toToken})`, 0);
  modalManager.closeModal();

  showToast(`Successfully swapped ${fromAmount} ${fromToken} to ${toToken}!`);
}

function processStakingTransaction() {
  const amount = parseFloat(document.getElementById('stake-amount').value);

  if (!amount || amount <= 0) {
    showToast('Please enter a valid amount', 'error');
    return;
  }

  if (amount > wallet.balance) {
    showToast('Insufficient balance', 'error');
    return;
  }

  // Simulate staking
  wallet.updateBalance(wallet.balance - amount);
  modalManager.closeModal();

  showToast(`Successfully staked ${amount} VYBE tokens!`);
}

// ══ UTILITY FUNCTIONS ════════════════════════════════

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.remove('hidden');

    setTimeout(() => {
      toast.classList.add('hidden');
    }, 3000);
  }
}

// ══ INITIALIZATION ════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
  wallet.updateUI();

  // Add input listeners for real-time updates
  const buyAmountInput = document.getElementById('buy-usd-amount');
  if (buyAmountInput) {
    buyAmountInput.addEventListener('input', function() {
      const usdAmount = parseFloat(this.value) || 0;
      const vybeAmount = usdAmount / wallet.usdRate;
      document.getElementById('buy-vybe-amount').textContent = vybeAmount.toFixed(1) + ' VYBE';
    });
  }

  const tradeFromInput = document.getElementById('trade-from-amount');
  if (tradeFromInput) {
    tradeFromInput.addEventListener('input', function() {
      const amount = parseFloat(this.value) || 0;
      // Simulate exchange rate calculation
      const exchangeRate = 0.0001; // 1 VYBE = 0.0001 ETH
      const toAmount = amount * exchangeRate;
      document.getElementById('trade-to-amount').value = toAmount.toFixed(6);
    });
  }

  // Initialize theme system
  initializeThemeSystem();

  // Ensure mode buttons reflect stored state at startup
  const currentTheme = localStorage.getItem('vybe-theme') || 'dark';
  const isAuto = localStorage.getItem('vybe-auto-theme') === 'true';
  updateThemeUI(currentTheme, isAuto);
});

// ══ THEME SYSTEM ════════════════════════════════

function initializeThemeSystem() {
  // Load saved theme or default to dark
  const savedTheme = localStorage.getItem('vybe-theme') || 'dark';
  const autoTheme = localStorage.getItem('vybe-auto-theme') === 'true';

  if (autoTheme) {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light', false);

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (localStorage.getItem('vybe-auto-theme') === 'true') {
        setTheme(e.matches ? 'dark' : 'light', false);
      }
    });
  } else {
    setTheme(savedTheme, false);
  }

  // Update UI to reflect current theme
  updateThemeUI(savedTheme, autoTheme);
}

function setTheme(themeName, saveToStorage = true) {
  // Remove all theme classes and data attributes
  document.documentElement.removeAttribute('data-theme');

  // Apply new theme
  if (themeName !== 'dark') {
    document.documentElement.setAttribute('data-theme', themeName);
  }

  // Save to localStorage
  if (saveToStorage) {
    localStorage.setItem('vybe-theme', themeName);
    localStorage.setItem('vybe-auto-theme', 'false');
  }

  // Update UI
  updateThemeUI(themeName, false);

  // Show confirmation
  showToast(`Theme changed to ${themeName.charAt(0).toUpperCase() + themeName.slice(1)}`);
}

function setMode(mode) {
  // Ensure auto-theme is disabled when manually choosing mode
  localStorage.setItem('vybe-auto-theme', 'false');

  setTheme(mode, true);

  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  showToast(`Mode set to ${mode.charAt(0).toUpperCase() + mode.slice(1)}`);
}

function toggleAutoTheme() {
  const autoThemeToggle = document.getElementById('auto-theme-toggle');
  const isAuto = autoThemeToggle.checked;

  localStorage.setItem('vybe-auto-theme', isAuto.toString());

  if (isAuto) {
    // Apply system theme
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light', false);
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
  } else {
    // Apply saved theme
    const savedTheme = localStorage.getItem('vybe-theme') || 'dark';
    setTheme(savedTheme, false);
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.mode === savedTheme));
  }

  updateThemeUI(null, isAuto);
}

function updateThemeUI(activeTheme, isAuto) {
  // Update theme selector buttons
  const themeButtons = document.querySelectorAll('.theme-option');
  themeButtons.forEach(button => {
    const theme = button.getAttribute('data-theme');
    if (isAuto) {
      button.classList.remove('active');
    } else {
      button.classList.toggle('active', theme === activeTheme);
    }
  });

  // Update mode toggles (dark/light)
  const modeButtons = document.querySelectorAll('.mode-btn');
  modeButtons.forEach(btn => {
    if (!isAuto && activeTheme) {
      const mode = btn.getAttribute('data-mode');
      btn.classList.toggle('active', mode === activeTheme);
    } else {
      btn.classList.remove('active');
    }
  });

  // Update auto theme toggle
  const autoToggle = document.getElementById('auto-theme-toggle');
  if (autoToggle) {
    autoToggle.checked = isAuto;
  }
}

// ══ SETTINGS FUNCTIONS ════════════════════════════════

function editProfile() {
  showToast('Edit Profile feature coming soon!');
}

function changePassword() {
  showToast('Change Password feature coming soon!');
}

function privacySettings() {
  showToast('Privacy Settings feature coming soon!');
}

function contentPreferences() {
  showToast('Content Preferences feature coming soon!');
}

function languageSettings() {
  showToast('Language Settings feature coming soon!');
}

function notificationSettings() {
  showToast('Notification Settings feature coming soon!');
}

function helpCenter() {
  showToast('Help Center feature coming soon!');
}

function reportProblem() {
  showToast('Report Problem feature coming soon!');
}

function aboutVYBE() {
  showToast('VYBE v2.1.0 - Feel the Energy!');
}

function exportData() {
  showToast('Data export started. You will receive an email when ready.');
}

function deleteAccount() {
  if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
    showToast('Account deletion request submitted. You will receive a confirmation email.');
  }
}

function logout() {
  if (confirm('Are you sure you want to log out?')) {
    showToast('Logging out...');
    // In a real app, this would clear session and redirect to login
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }
}

// ══ PAGE NAVIGATION HELPERS ════════════════════════════════

function goPage(pageName) {
  // Hide all overlays
  document.querySelectorAll('.page-overlay').forEach(overlay => {
    overlay.classList.add('hidden');
  });

  // Show requested page
  const page = document.getElementById(`page-${pageName}`);
  if (page) {
    page.classList.remove('hidden');

    // Update sidebar active state
    document.querySelectorAll('.sb-btn').forEach(btn => btn.classList.remove('active'));
    const navBtn = document.getElementById(`nav-${pageName}`);
    if (navBtn) navBtn.classList.add('active');

    // Special handling for settings page - update theme UI
    if (pageName === 'settings') {
      const currentTheme = localStorage.getItem('vybe-theme') || 'dark';
      const isAuto = localStorage.getItem('vybe-auto-theme') === 'true';
      updateThemeUI(currentTheme, isAuto);
    }
  }
}

function closePage() {
  document.querySelectorAll('.page-overlay').forEach(overlay => {
    overlay.classList.add('hidden');
  });

  // Return to home
  goPage('home');
}</content>
<parameter name="filePath">c:\Users\USER\.gemini\antigravity\scratch\vybe\token.js