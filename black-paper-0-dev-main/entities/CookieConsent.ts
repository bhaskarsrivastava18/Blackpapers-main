import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity()
export class CookieConsent {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: true })
  ipAddress!: string;

  @Column({ nullable: true })
  userAgent!: string;

  @Column()
  status!: string; // 'accepted' or 'declined'

  @CreateDateColumn()
  createdAt!: Date;
}
