import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { Client } from "./Client";
import { User } from "./User";

@Entity()
export class ExecutionTask {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  clientId!: number;

  @Column()
  serviceName!: string;

  @Column({ nullable: true })
  assignedExeId!: number; // Assigned by Coordinator to EXE 01, EXE 02, etc.

  @Column({ nullable: true })
  coordinatorId!: number;

  @Column({ default: "Unassigned" }) // Unassigned, Assigned, In Progress, Dept Pending, Client Action, Completed
  status!: string;

  @Column({ nullable: true })
  dueDate!: Date;

  @Column({ default: "Medium" }) // Low, Medium, High, Urgent
  priority!: string;

  @Column({ type: "text", nullable: true })
  remarks!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => Client, client => client.id, { onDelete: "CASCADE" })
  @JoinColumn({ name: "clientId" })
  client!: Client;

  @ManyToOne(() => User, user => user.id, { onDelete: "SET NULL" })
  @JoinColumn({ name: "assignedExeId" })
  assignedExe!: User;
}
