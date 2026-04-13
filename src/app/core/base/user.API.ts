import { User } from './../interfaces/user';
import { Observable } from 'rxjs';
export abstract class UserAPI {
  abstract getAllUsers(): Observable<User[]>;
}
