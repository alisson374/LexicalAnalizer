/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { LexicalAnalizerService } from './LexicalAnalizer.service';

describe('Service: LexicalAnalizer', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [LexicalAnalizerService]
    });
  });

  it('should ...', inject([LexicalAnalizerService], (service: LexicalAnalizerService) => {
    expect(service).toBeTruthy();
  }));
});
