import { Injectable } from '@angular/core';
import { Poll } from './poll.models';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PollCreate } from './poll-create.models';

@Injectable({
  providedIn: 'root',
})
export class PollService {
  private baseUrl = 'http://localhost:8080/api/polls';

  constructor(private http: HttpClient) {}

  createPoll(poll: PollCreate): Observable<Poll> {
    return this.http.post<Poll>(this.baseUrl, poll);
  }

  getPolls(): Observable<Poll[]> {
    return this.http.get<Poll[]>(this.baseUrl);
  }

  vote(pollId: number, optionIndex: number): Observable<void> {
    const url = `${this.baseUrl}/vote`;
    return this.http.post<void>(url, { pollId, optionIndex });
  }
}
