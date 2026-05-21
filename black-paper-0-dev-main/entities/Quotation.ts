import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { Lead } from "./Lead";
import { User } from "./User";

@Entity()
export class Quotation {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  leadId!: number;

  @Column({ nullable: true })
  clientId!: number;

  @Column()
  serviceName!: string;

  @Column({ type: "text", nullable: true })
  description!: string;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  amount!: number;

  @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
  discount!: number;

  @Column({ type: "decimal", precision: 10, scale: 2, default: 18 }) // 18% GST default
  gstPercentage!: number;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  totalAmount!: number;

  @Column({ default: "Draft" }) // Draft, Sent, Accepted, Paid, Converted
  status!: string;

  @Column({ nullable: true })
  preparedById!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => Lead, lead => lead.id, { onDelete: "CASCADE" })
  @JoinColumn({ name: "leadId" })
  lead!: Lead;

  @ManyToOne(() => User, user => user.id, { onDelete: "SET NULL" })
  @JoinColumn({ name: "preparedById" })
  preparedBy!: User;
}
