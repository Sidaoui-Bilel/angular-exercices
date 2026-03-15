import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ErrorHandlerService } from './error-handler.service';

describe('AppErrorHandler', () => {
  let errorHandler: ErrorHandlerService;
  let notificationService: NzNotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ErrorHandlerService,
        {
          provide: NzNotificationService,
          useValue: {
            error: vi.fn(),
          },
        },
      ],
    });

    errorHandler = TestBed.inject(ErrorHandlerService);
    notificationService = TestBed.inject(NzNotificationService);
  });

  it('should be created', () => {
    expect(errorHandler).toBeTruthy();
  });

  it('should not show a notification for HttpErrorResponse', () => {
    const httpError = new HttpErrorResponse({
      error: '404 Not Found',
      status: 404,
      statusText: 'Not Found',
    });

    errorHandler.handleError(httpError);
    expect(notificationService.error).not.toHaveBeenCalled();
  });

  it('should show a notification for a normal error', () => {
    const error = new Error('Test error message');

    errorHandler.handleError(error);
    expect(notificationService.error).toHaveBeenCalledWith(
      'JavaScript Error',
      'An error occurred. Test error message',
      { nzDuration: 3000, nzAnimate: true },
    );
  });
});
