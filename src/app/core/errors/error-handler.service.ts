import { HttpErrorResponse } from '@angular/common/http';
import { ErrorHandler, inject, Injectable, Injector } from '@angular/core';
import { NzNotificationService } from 'ng-zorro-antd/notification';

@Injectable({
  providedIn: 'root',
})
export class ErrorHandlerService extends ErrorHandler {
  private readonly injector = inject(Injector);

  override handleError(error: Error): void {
    try {
      if (error instanceof HttpErrorResponse) return;
      let displayMessage = 'An error occurred. ';
      displayMessage += error?.message;
      this.injector.get(NzNotificationService).error('JavaScript Error', displayMessage, {
        nzDuration: 3000,
        nzAnimate: true,
      });
      super.handleError(error);
    } catch (error) {
      return super.handleError(error as Error);
    }
  }
}
