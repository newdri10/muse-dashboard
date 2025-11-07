// Sistema de autenticação simples com código alfanumérico

import { therapistDB, clientDB } from '../db';
import type { Therapist, Client } from '../types';

export function generateAccessCode(length: number = 8): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Remove letras/números confusos
  let code = '';
  for (let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export async function authenticateUser(accessCode: string): Promise<{
  user: Therapist | Client | null;
  type: 'therapist' | 'client' | null;
}> {
  // Tentar autenticar como terapeuta
  const therapist = therapistDB.getByAccessCode(accessCode);
  if (therapist) {
    return { user: therapist, type: 'therapist' };
  }

  // Tentar autenticar como cliente
  const client = clientDB.getByAccessCode(accessCode);
  if (client) {
    return { user: client, type: 'client' };
  }

  return { user: null, type: null };
}

export function validateAccessCode(code: string): boolean {
  return /^[A-Z0-9]{6,12}$/.test(code);
}

export function createTherapistAccount(data: {
  name: string;
  email: string;
  specialty: string;
}): { therapist: Therapist; accessCode: string } {
  const accessCode = generateAccessCode(10);

  const therapist = therapistDB.create({
    type: 'therapist',
    name: data.name,
    email: data.email,
    specialty: data.specialty,
    accessCode,
    isActive: true,
    clients: []
  });

  return { therapist, accessCode };
}

export function createClientAccount(data: {
  name: string;
  childName: string;
  childAge: number;
  therapistId: string;
}): { client: Client; accessCode: string } {
  const accessCode = generateAccessCode(8);

  const client = clientDB.create({
    type: 'client',
    name: data.name,
    childName: data.childName,
    childAge: data.childAge,
    therapistId: data.therapistId,
    accessCode,
    isActive: true,
    subscriptionStatus: 'active',
    subscriptionStartDate: new Date().toISOString()
  });

  return { client, accessCode };
}

export function regenerateAccessCode(userId: string, userType: 'therapist' | 'client'): string {
  const newCode = generateAccessCode(userType === 'therapist' ? 10 : 8);

  if (userType === 'therapist') {
    therapistDB.update(userId, { accessCode: newCode });
  } else {
    clientDB.update(userId, { accessCode: newCode });
  }

  return newCode;
}

export function blockUser(userId: string, userType: 'therapist' | 'client'): boolean {
  if (userType === 'therapist') {
    const result = therapistDB.update(userId, { isActive: false });
    return !!result;
  } else {
    const result = clientDB.update(userId, { isActive: false });
    return !!result;
  }
}

export function unblockUser(userId: string, userType: 'therapist' | 'client'): boolean {
  if (userType === 'therapist') {
    const result = therapistDB.update(userId, { isActive: true });
    return !!result;
  } else {
    const result = clientDB.update(userId, { isActive: true });
    return !!result;
  }
}
