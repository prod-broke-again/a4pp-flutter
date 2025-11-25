import { apiClient, ApiUtils, type ApiResponse } from './api'

// Типы согласно новой API документации
export interface Role {
  name: string
  color: string
}

/**
 * Сервис для работы с ролями согласно новой API документации
 */
export class RoleService {
  /**
   * Получение списка всех ролей
   */
  async getRoles(): Promise<Role[]> {
    const response = await apiClient.get<Role[]>('/roles')
    return response
  }
}

// Экспортируем единственный экземпляр сервиса
export const roleService = new RoleService()
export default roleService
