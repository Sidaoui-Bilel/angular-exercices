import { withDevtools } from '@angular-architects/ngrx-toolkit';
import { signalStore, withState } from '@ngrx/signals';
import { User } from '@shared/models';

interface UserState {
  user: User;
  isAdmin: boolean;
}

const initialState: UserState = {
  user: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
  },
  isAdmin: false,
};

export type UserStore = typeof UserStore;
export const UserStore = signalStore(
  { providedIn: 'root' },
  withDevtools('User Store'),
  withState(initialState),
);
