import { PGMetaData } from 'src/common/queries/pg.query';
import { TaskPriority } from 'src/tasks/models/task_priority';
import { TaskStatus } from 'src/tasks/models/task_status';

export class UpdateTask {
  @PGMetaData({})
  title?: string;

  @PGMetaData({})
  status?: TaskStatus;

  @PGMetaData({})
  priority?: TaskPriority;

  @PGMetaData({ column: 'category_ids' })
  categoryIds?: number[];

  @PGMetaData({ column: 'start_date' })
  startDate?: Date;

  @PGMetaData({ column: 'end_date' })
  endDate?: Date;

  @PGMetaData({})
  description?: string;

  constructor(args: Partial<UpdateTask>) {
    Object.assign(this, args);
  }
}
