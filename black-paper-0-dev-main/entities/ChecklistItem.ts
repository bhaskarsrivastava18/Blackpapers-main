import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { ExecutionTask } from "./ExecutionTask";

@Entity()
export class ChecklistItem {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  taskId!: number;

  @Column()
  itemName!: string;

  @Column({ default: false })
  isCompleted!: boolean;

  @Column({ default: false })
  isDocumentRequired!: boolean;

  @Column({ nullable: true })
  documentUrl!: string;

  @Column({ type: "text", nullable: true })
  remarks!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => ExecutionTask, task => task.id, { onDelete: "CASCADE" })
  @JoinColumn({ name: "taskId" })
  task!: ExecutionTask;
}
