import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setupMobileMenu } from './mobile-menu';

describe('setupMobileMenu', () => {
  let mockNav: HTMLElement;
  let mockToggle: HTMLButtonElement;
  let mockPanel: HTMLElement;
  let mockClosers: HTMLAnchorElement[];

  beforeEach(() => {
    // Reset all mocks
    vi.clearAllMocks();
    
    // Mock the DOM elements
    mockNav = {
      dataset: { mobileOpen: 'false' },
      querySelector: vi.fn(),
      addEventListener: vi.fn(),
      querySelectorAll: vi.fn(),
    } as unknown as HTMLElement;

    mockToggle = {
      setAttribute: vi.fn(),
      addEventListener: vi.fn(),
      focus: vi.fn(),
    } as unknown as HTMLButtonElement;

    mockPanel = {
      setAttribute: vi.fn(),
      addEventListener: vi.fn(),
      removeAttribute: vi.fn(),
    } as unknown as HTMLElement;

    mockClosers = [
      { addEventListener: vi.fn() } as unknown as HTMLAnchorElement,
      { addEventListener: vi.fn() } as unknown as HTMLAnchorElement,
    ];

    // Setup querySelector mocks
    mockNav.querySelector.mockImplementation((selector: string) => {
      if (selector === '.nav__toggle') return mockToggle;
      if (selector === '.nav__panel') return mockPanel;
      return null;
    });
    
    // Mock querySelectorAll for closers
    mockNav.querySelectorAll.mockReturnValue(mockClosers as unknown as NodeListOf<HTMLAnchorElement>);
    
    // Mock window.innerWidth
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 640,
    });
    
    // Mock document.addEventListener
    document.addEventListener = vi.fn();
  });

  it('should open the menu when toggle is clicked and menu is closed', () => {
    mockNav.dataset.mobileOpen = 'false';
    
    setupMobileMenu(mockNav, mockToggle, mockPanel);
    
    // Check that the click handler was added to toggle
    expect(mockToggle.addEventListener).toHaveBeenCalledWith('click', expect.any(Function));
    
    // Get the actual click handler and call it
    const clickHandler = mockToggle.addEventListener.mock.calls.find(call => call[0] === 'click')[1];
    if (clickHandler) {
      clickHandler({});
    }
    
    expect(mockNav.dataset.mobileOpen).toBe('true');
    expect(mockToggle.setAttribute).toHaveBeenCalledWith('aria-expanded', 'true');
    expect(mockPanel.setAttribute).toHaveBeenCalledWith('aria-hidden', 'false');
  });

  it('should close the menu when toggle is clicked and menu is open', () => {
    mockNav.dataset.mobileOpen = 'true';
    
    setupMobileMenu(mockNav, mockToggle, mockPanel);
    
    // Check that the click handler was added to toggle
    expect(mockToggle.addEventListener).toHaveBeenCalledWith('click', expect.any(Function));
    
    // Get the actual click handler and call it
    const clickHandler = mockToggle.addEventListener.mock.calls.find(call => call[0] === 'click')[1];
    if (clickHandler) {
      clickHandler({});
    }
    
    expect(mockNav.dataset.mobileOpen).toBe('false');
    expect(mockToggle.setAttribute).toHaveBeenCalledWith('aria-expanded', 'false');
    expect(mockPanel.setAttribute).toHaveBeenCalledWith('aria-hidden', 'true');
  });

  it('should set aria-expanded to true when opening menu', () => {
    setupMobileMenu(mockNav, mockToggle, mockPanel);
    
    // Check that the click handler was added to toggle
    expect(mockToggle.addEventListener).toHaveBeenCalledWith('click', expect.any(Function));
    
    // Get the actual click handler and call it to open
    const clickHandler = mockToggle.addEventListener.mock.calls.find(call => call[0] === 'click')[1];
    if (clickHandler) {
      clickHandler({});
    }
    
    expect(mockToggle.setAttribute).toHaveBeenCalledWith('aria-expanded', 'true');
  });

  it('should set aria-expanded to false when closing menu', () => {
    setupMobileMenu(mockNav, mockToggle, mockPanel);
    
    // Check that the click handler was added to toggle
    expect(mockToggle.addEventListener).toHaveBeenCalledWith('click', expect.any(Function));
    
    // Get the actual click handler and call it to open then close
    const clickHandler = mockToggle.addEventListener.mock.calls.find(call => call[0] === 'click')[1];
    if (clickHandler) {
      clickHandler({}); // Open
      clickHandler({}); // Close
    }
    
    expect(mockToggle.setAttribute).toHaveBeenCalledWith('aria-expanded', 'false');
  });

  it('should close menu and return focus to toggle when Escape key is pressed while menu is open', () => {
    mockNav.dataset.mobileOpen = 'true';
    
    setupMobileMenu(mockNav, mockToggle, mockPanel);
    
    // Check that the keydown handler was added to document
    expect(document.addEventListener).toHaveBeenCalledWith('keydown', expect.any(Function));
    
    // Get the actual keydown handler and call it
    const keydownHandler = document.addEventListener.mock.calls.find(call => call[0] === 'keydown')[1];
    if (keydownHandler) {
      keydownHandler({ key: 'Escape' } as KeyboardEvent);
    }
    
    expect(mockNav.dataset.mobileOpen).toBe('false');
    expect(mockToggle.focus).toHaveBeenCalled();
  });

  it('should not do anything when Escape key is pressed while menu is closed', () => {
    mockNav.dataset.mobileOpen = 'false';
    
    setupMobileMenu(mockNav, mockToggle, mockPanel);
    
    // Check that the keydown handler was added to document
    expect(document.addEventListener).toHaveBeenCalledWith('keydown', expect.any(Function));
    
    // Get the actual keydown handler and call it
    const keydownHandler = document.addEventListener.mock.calls.find(call => call[0] === 'keydown')[1];
    if (keydownHandler) {
      keydownHandler({ key: 'Escape' } as KeyboardEvent);
    }
    
    expect(mockNav.dataset.mobileOpen).toBe('false');
    expect(mockToggle.focus).not.toHaveBeenCalled();
  });

  it('should close menu when clicking on a closer link', () => {
    setupMobileMenu(mockNav, mockToggle, mockPanel);
    
    // Check that the click handlers were added to closers
    expect(mockClosers[0].addEventListener).toHaveBeenCalledWith('click', expect.any(Function));
    
    // Get the actual click handler and call it
    const closerClickHandler = mockClosers[0].addEventListener.mock.calls.find(call => call[0] === 'click')[1];
    if (closerClickHandler) {
      closerClickHandler({} as Event);
    }
    
    expect(mockNav.dataset.mobileOpen).toBe('false');
  });

  // Test 2: With innerWidth 375, when opening and closing menu with button panel should have aria-hidden="true"
  it('should have aria-hidden="true" when opening and closing menu on mobile screen size', () => {
    // Set window width to mobile size (375px)
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 375,
    });
    
    setupMobileMenu(mockNav, mockToggle, mockPanel);
    
    // Open the menu
    const clickHandler = mockToggle.addEventListener.mock.calls.find(call => call[0] === 'click')[1];
    if (clickHandler) {
      clickHandler({}); // Open menu
    }
    
    // Check that aria-hidden is set to false when opening on mobile
    expect(mockPanel.setAttribute).toHaveBeenCalledWith('aria-hidden', 'false');
    
    // Close the menu
    if (clickHandler) {
      clickHandler({}); // Close menu
    }
    
    // Check that aria-hidden is set to true when closing on mobile
    expect(mockPanel.setAttribute).toHaveBeenCalledWith('aria-hidden', 'true');
  });

  // Test 3: With innerWidth 1024, after opening menu and triggering resize event, panel should have removeAttribute('aria-hidden')
  it('should remove aria-hidden attribute when resizing to desktop after opening menu', () => {
    // Set window width to desktop size (1024px)
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    });
    
    setupMobileMenu(mockNav, mockToggle, mockPanel);
    
    // Open the menu first
    const clickHandler = mockToggle.addEventListener.mock.calls.find(call => call[0] === 'click')[1];
    if (clickHandler) {
      clickHandler({}); // Open menu
    }
    
    // Verify that aria-hidden was set to false when opening
    expect(mockPanel.setAttribute).toHaveBeenCalledWith('aria-hidden', 'false');
    
    // Mock the resize event listener function directly since we can't access window.addEventListener.mock.calls
    // We need to call the resize handler manually by accessing it from the setup
    const originalAddEventListener = window.addEventListener;
    
    // We'll create a mock resize handler and check if it's called correctly
    let resizeHandler: ((event: Event) => void) | null = null;
    
    // Mock window.addEventListener to capture the resize handler
    window.addEventListener = vi.fn((event, handler) => {
      if (event === 'resize') {
        resizeHandler = handler as (event: Event) => void;
      }
      // Call the original to maintain normal behavior
      originalAddEventListener.call(window, event, handler);
    });
    
    // Re-setup the mobile menu to capture the resize handler
    mockNav.dataset.mobileOpen = 'false';
    setupMobileMenu(mockNav, mockToggle, mockPanel);
    
    // Open the menu again
    const clickHandler2 = mockToggle.addEventListener.mock.calls.find(call => call[0] === 'click')[1];
    if (clickHandler2) {
      clickHandler2({}); // Open menu
    }
    
    // Trigger resize event manually by calling the captured handler
    if (resizeHandler) {
      resizeHandler({} as Event); // Trigger resize event
    }
    
    // Check that removeAttribute was called on the panel to remove aria-hidden
    expect(mockPanel.removeAttribute).toHaveBeenCalledWith('aria-hidden');
    
    // Verify that setAttribute with 'aria-hidden', 'true' was NOT called
    expect(mockPanel.setAttribute).not.toHaveBeenCalledWith('aria-hidden', 'true');
  });

});