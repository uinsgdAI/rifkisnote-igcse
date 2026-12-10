export interface NavDropdownState {
  open: boolean;
  pinned: boolean;
}

export type NavDropdownEvent =
  | { type: 'mouseEnter'; pointerType?: string }
  | { type: 'mouseLeave' }
  | { type: 'clickButton' }
  | { type: 'keyOpen' }
  | { type: 'selectItem' }
  | { type: 'outsidePointerDown' }
  | { type: 'escape' };

export const INITIAL_NAV_DROPDOWN_STATE: NavDropdownState = {
  open: false,
  pinned: false,
};

export function reduceNavDropdown(
  state: NavDropdownState,
  event: NavDropdownEvent
): {
  next: NavDropdownState;
  scheduleHoverClose: boolean;
  cancelHoverClose: boolean;
} {
  switch (event.type) {
    case 'mouseEnter':
      if (event.pointerType === 'touch') {
        return { next: state, scheduleHoverClose: false, cancelHoverClose: true };
      }
      return {
        next: { open: true, pinned: state.pinned },
        scheduleHoverClose: false,
        cancelHoverClose: true,
      };
    case 'mouseLeave':
      if (state.pinned) {
        return { next: state, scheduleHoverClose: false, cancelHoverClose: false };
      }
      return { next: state, scheduleHoverClose: true, cancelHoverClose: false };
    case 'clickButton':
      if (!state.open || !state.pinned) {
        return {
          next: { open: true, pinned: true },
          scheduleHoverClose: false,
          cancelHoverClose: true,
        };
      }
      return {
        next: INITIAL_NAV_DROPDOWN_STATE,
        scheduleHoverClose: false,
        cancelHoverClose: true,
      };
    case 'keyOpen':
      return {
        next: { open: true, pinned: true },
        scheduleHoverClose: false,
        cancelHoverClose: true,
      };
    case 'selectItem':
    case 'outsidePointerDown':
    case 'escape':
      return {
        next: INITIAL_NAV_DROPDOWN_STATE,
        scheduleHoverClose: false,
        cancelHoverClose: true,
      };
  }
}
