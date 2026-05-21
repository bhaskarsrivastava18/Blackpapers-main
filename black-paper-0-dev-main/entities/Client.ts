import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn } from "typeorm";
import { Lead } from "./Lead";

@Entity()
export class Client {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  leadId!: number;

  @Column()
  name!: string;

  @Column({ nullable: true })
  entityName!: string;

  @Column({ nullable: true })
  mobile!: string;

  @Column({ nullable: true })
  email!: string;

  @Column({ nullable: true })
  pan!: string;

  @Column({ nullable: true })
  gst!: string;

  @Column({ nullable: true })
  cin!: string;

  @Column({ nullable: true })
  address!: string;

  @Column({ nullable: true, unique: true })
  portalToken!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToOne(() => Lead, { onDelete: "CASCADE" })
  @JoinColumn({ name: "leadId" })
  lead!: Lead;
}
