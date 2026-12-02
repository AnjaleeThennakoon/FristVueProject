import { defineStore } from "pinia";

export const useTeamStore = defineStore("team", {
  state: () => ({
    name: "",
    sports: 0,
    members: [],
  }),
  actions: {
    async fill() {
      const { default: team } = await import("@/team.json");
      this.$state = team;
    },
    grow(sports) {
      this.sports = sports;
    },
  },
  getters: {
    sportsRemaining: (state) => state.sports - state.members.length,
  },
});
