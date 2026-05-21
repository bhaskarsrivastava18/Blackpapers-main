import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { Lead } from "./Lead";
import { User } from "./User";

@Entity()
export class Communication {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  leadId!: number;

  @Column({ nullable: true })
  userId!: number;

  @Column()
  type!: string; // 'call', 'whatsapp', 'email', 'note', 'meeting'

  @Column({ type: "text" })
  notes!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => Lead, lead => lead.id, { onDelete: "CASCADE" })
  @JoinColumn({ name: "leadId" })
  lead!: Lead;

  @ManyToOne(() => User, user => user.id, { onDelete: "SET NULL", nullable: true })
  @JoinColumn({ name: "userId" })
  user!: User;
}
