export interface Role { id?: number; name?: string }

export interface User {
  id?: number;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  username?: string;
  email?: string;
  password?: string;
  role?: Role;
}

export interface Task {
  id?: number;
  title?: string;
  description?: string;
  status?: string;
  dueDate?: string; // ISO date
  creator?: User;
  assignee?: User;
  priority?: string;
}

export interface TaskDto {
  id?: number;
  title?: string;
  description?: string;
  status?: string;
  dueDate?: string;
  priority?: string;
  creatorId?: number; // added for filtering by creator
  creatorName?: string;
  assigneeId?: number; // useful for assignment operations
  assigneeName?: string;
  remark?: string;
}


