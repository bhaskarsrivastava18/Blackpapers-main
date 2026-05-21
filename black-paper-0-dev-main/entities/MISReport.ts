import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { User } from "./User";
import { ExecutionTask } from "./ExecutionTask";

@Entity()
export class MISReport {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  userId!: number; // Execution Employee ID

  @Column()
  taskId!: number; // Assigned Client / Service

  @Column({ type: "date" })
  date!: string;

  @Column({ type: "text" })
  tasksCompleted!: string;

  @Column({ type: "text", nullable: true })
  tasksPending!: string;

  @Column({ type: "text", nullable: true })
  blockers!: string;

  @Column({ nullable: true })
  timeSpentMinutes!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => User, user => user.id, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user!: User;

  @ManyToOne(() => ExecutionTask, task => task.id, { onDelete: "CASCADE" })
  @JoinColumn({ name: "taskId" })
  task!: ExecutionTask;
}
