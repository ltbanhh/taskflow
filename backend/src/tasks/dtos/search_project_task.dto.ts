import { Expose, Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import type { PGQueryValue } from 'src/common/queries/pg.query';
import { parseRangeInput } from 'src/common/utils/queries.util';
import { TaskPriority } from 'src/tasks/models/task_priority';
import { TaskStatus } from 'src/tasks/models/task_status';
import { SearchProjectTaskInput } from '../services/inputs/search_project_task.input';
import { TaskResponseDTO } from './task.dto';

export class SearchProjectTaskRequestDTO {
  @ApiPropertyOptional({
    enum: TaskStatus,
    description: 'Filter tasks by their current status',
  })
  @Expose()
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @ApiPropertyOptional({
    enum: TaskPriority,
    description: 'Filter tasks by their priority',
  })
  @Expose()
  @IsOptional()
  @IsEnum(TaskPriority)
  priority?: TaskPriority;

  @ApiPropertyOptional({
    name: 'category_id',
    type: Number,
    description: 'Filter by category ID',
  })
  @Expose({ name: 'category_id' })
  @IsOptional()
  @IsNumber()
  categoryId?: number;

  @ApiPropertyOptional({
    name: 'start_date',
    description:
      'Filter by start date. Supports single Unix timestamp or range (min,max)',
    example: '1704345731,1706937731',
    type: String,
  })
  @Expose({ name: 'start_date' })
  @IsOptional()
  @Transform(({ value }) => parseRangeInput(value), { toClassOnly: true })
  startDate?: PGQueryValue<Date>;

  @ApiPropertyOptional({
    name: 'end_date',
    description:
      'Filter by end date. Supports single Unix timestamp or range (min,max)',
    example: '1704345731',
    type: String,
  })
  @Expose({ name: 'end_date' })
  @IsOptional()
  @Transform(({ value }) => parseRangeInput(value), { toClassOnly: true })
  endDate?: PGQueryValue<Date>;

  @ApiPropertyOptional({
    example: 'created_at',
    default: 'created_at',
    description: 'The field to sort the results by',
  })
  @Expose()
  @IsOptional()
  @IsString()
  sort: string = 'created_at';

  @ApiPropertyOptional({
    example: false,
    default: false,
    description: 'Sort order: true for ascending, false for descending',
  })
  @Expose()
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  asc: boolean = false;

  constructor(args: Partial<SearchProjectTaskRequestDTO>) {
    Object.assign(this, args);
  }

  toSearchProjectTaskInput(projectId: number) {
    return new SearchProjectTaskInput({
      ...this,
      projectId: projectId,
    });
  }
}

export class SearchProjectTaskResponseDTO {
  @Expose()
  @Type(() => TaskResponseDTO)
  @ApiProperty({ type: [TaskResponseDTO] })
  tasks: TaskResponseDTO[];
  constructor(args: Partial<SearchProjectTaskResponseDTO>) {
    Object.assign(this, args);
  }
}
