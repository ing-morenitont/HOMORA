import { create } from 'zustand';
import { Group, GroupMember } from '../types';

interface GroupsState {
  groups: Group[];
  currentGroup: Group | null;
  isLoading: boolean;

  setGroups: (groups: Group[]) => void;
  addGroup: (group: Group) => void;
  updateGroup: (groupId: string, updates: Partial<Group>) => void;
  removeGroup: (groupId: string) => void;
  setCurrentGroup: (group: Group | null) => void;
  updateMember: (groupId: string, uid: string, updates: Partial<GroupMember>) => void;
  setLoading: (loading: boolean) => void;
}

export const useGroupsStore = create<GroupsState>((set) => ({
  groups: [],
  currentGroup: null,
  isLoading: false,

  setGroups: (groups) => set({ groups }),

  addGroup: (group) =>
    set((state) => ({ groups: [group, ...state.groups] })),

  updateGroup: (groupId, updates) =>
    set((state) => ({
      groups: state.groups.map((g) =>
        g.id === groupId ? { ...g, ...updates } : g
      ),
      currentGroup:
        state.currentGroup?.id === groupId
          ? { ...state.currentGroup, ...updates }
          : state.currentGroup,
    })),

  removeGroup: (groupId) =>
    set((state) => ({
      groups: state.groups.filter((g) => g.id !== groupId),
      currentGroup:
        state.currentGroup?.id === groupId ? null : state.currentGroup,
    })),

  setCurrentGroup: (currentGroup) => set({ currentGroup }),

  updateMember: (groupId, uid, updates) =>
    set((state) => ({
      groups: state.groups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              members: g.members.map((m) =>
                m.uid === uid ? { ...m, ...updates } : m
              ),
            }
          : g
      ),
    })),

  setLoading: (isLoading) => set({ isLoading }),
}));
