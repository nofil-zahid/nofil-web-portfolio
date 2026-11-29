'use client';
import { ExperienceItem } from '@/types/model';
import { Briefcase, Code } from 'lucide-react';

export const experiences: ExperienceItem[] = [
  {
    role: 'Associate Software Engineer',
    company: 'STACK360',
    startDate: new Date(2025, 6),
    endDate: null,
    website: 'https://stack360.co/',
    responsibilities: [
      'Designed and developed multi-tenant SaaS systems with tenant isolation, PostgreSQL multi-schema architecture, tenant-aware routing, authentication, and role-based access control.',
      'Engineered business platforms for audit management, client onboarding, insurance operations, and workforce management, translating operational requirements into structured digital workflows.',
      'Worked with microservices architecture and backend service development, building REST APIs, service integrations, asynchronous processing, background jobs, and event-driven workflows.',
      'Developed collaborative document and negotiation systems with real-time synchronization, commenting, text highlighting, and permission-based collaboration.',
      'Built data processing pipelines for CSV and Excel imports, including validation, normalization, error handling, and structured exports to streamline data-intensive operations.',
      // 'Developed mailbox integration workflows for Google Workspace and Microsoft 365, covering OAuth authentication, inbound/outbound email, and message synchronization.',
      'Integrated external APIs, payment services, email providers, and document generation workflows; contributed to Docker-based environments, deployment, production debugging, and application maintenance.',
      'Expanded DevOps and platform engineering skills through hands-on practice with Docker, Kubernetes, Helm, ArgoCD, Terraform, CI/CD pipelines, and observability.',
    ],
    icon: Code,
  },
  {
    role: 'MERN Stack Developer',
    company: 'Directorate of Information Technology, GCUL',
    website: 'https://gcu.edu.pk/directorate-IT.php',
    startDate: new Date(2023, 10),
    endDate: new Date(2025, 6),
    responsibilities: [
      'Developed and maintained full-stack institutional applications supporting university administration, student services, financial operations, and departmental workflows.',
      'Engineered dynamic HR reporting functionality with configurable frontend filters and PDF report generation, enabling administrators to generate reports based on selected criteria.',
      'Implemented student dues management workflows covering fee configuration, challan generation, and financial verification for multiple student services, including student cards and clearance-related requests.',
      'Developed student clearance and verification modules, including a security verification feature that enabled personnel to retrieve and validate student records using roll numbers.',
      'Integrated Socket.IO into the Student Request Management System to enable real-time communication and request status updates between students and administrative staff.',
      'Enhanced membership management systems with registration, membership requests, payment and challan workflows, card issuance, data management, and reporting/export functionality.',
      'Developed and deployed a departmental document tracking system to digitize file movement, departmental transfers, and administrative tracking processes.',
    ],
    icon: Briefcase,
  },
];
