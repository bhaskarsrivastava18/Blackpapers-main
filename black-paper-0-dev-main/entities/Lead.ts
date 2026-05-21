import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Lead {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: true })
  name!: string;

  @Column({ nullable: true })
  mobile!: string;

  @Column({ nullable: true })
  alternateMobile!: string;

  @Column({ nullable: true })
  email!: string;

  @Column({ nullable: true })
  state!: string;

  @Column({ nullable: true })
  city!: string;

  @Column({ nullable: true })
  entityName!: string;

  @Column({ nullable: true })
  entityType!: string;

  @Column({ nullable: true })
  serviceInterested!: string;

  @Column({ nullable: true })
  source!: string;

  @Column({ nullable: true })
  campaignName!: string;

  @Column({ default: 'L1 Lead' })
  stage!: string; // 'L1 Lead', 'Take It 1', 'Take It 2', 'Documents Received', 'Prospect', 'Converted', 'Junk Lead', 'Routed', 'Reassigned', 'Call Not Received', 'Cold'

  @Column({ nullable: true })
  assignedBgcId!: number; // Reference to User.id

  @Column({ default: 0 })
  leadScore!: number;

  @Column({ type: "text", nullable: true })
  remarks!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
