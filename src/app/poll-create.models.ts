import { OptionVote } from './poll.models';

export interface PollCreate {
  question: '';
  options: OptionVote[];
}
