/*
 * SLEEPER API SERVICE - Handles all communication with Sleeper's fantasy football API
 * 
 * No authentication required - Sleeper API is completely open and read-only
 */


export class SleeperAPI {
    private baseUrl = 'https://api.sleeper.app/v1'


    // Get current Sport state (week, season status)
    async getSportState(type_of_sport: string) {
        try {
        const response = await fetch(`${this.baseUrl}/state/${type_of_sport}`);
        if (!response.ok) {
            throw new Error('Failed to fetch NFL state');
        }
        return await response.json();
        } catch (error) {
        console.error('Error fetching NFL state:', error);
        throw error;
        }
    }

    // Get user information from Sleeper username
    async getUserInformationFromUsername(username: string) {
        try {
            const response = await fetch(`${this.baseUrl}/user/${username}`);
            if (!response.ok) {
            throw new Error(`User ${username} not found on Sleeper (status ${response.status})`);
            }

            const data = await response.json();

            if (!data) {
            throw new Error(`User ${username} not found on Sleeper (empty response)`);
            }
            return data;
        } catch (error) {
            console.error('Error fetching Sleeper user:', error);
            throw error;
        }
    }


    // Get all leagues for a user - parameters: userID, season, type_of_sport
    async getUserLeaguesFromUserIdAndSportAndSeason(userId: string, type_of_sport: string, season: string) {
        try {
            console.log(`Fetching leagues for user ${userId} in season ${season}`);
            const response = await fetch(`${this.baseUrl}/user/${userId}/leagues/${type_of_sport}/${season}`)

            if (!response.ok) {
                throw new Error(`Failed to fetch leagues for user ${userId} in the ${season} season for the ${type_of_sport} sport`)
            }

            const leagues = await response.json();

            if (!leagues || leagues.length === 0) {
                console.log(`No leagues found for user ${userId} in the ${season} season`)
                return []
            }

            console.log(`Found ${leagues.length} leagues for user ${userId}:`, leagues)
            return leagues

        } catch (error) {
        console.error(`Error fetching leagues for season ${season}:`, error)
        throw error
        }
    }

    // Get info on specfic league - parameters: leagueId
    async getSpecficLeagueFromLeagueId(leagueId: string) {
        try {
            console.log(`Fetching specfic information on league ${leagueId}`)
            const response = await fetch(`${this.baseUrl}/leagues/${leagueId}`)

            if (!response.ok) {
                throw new Error(`League ${leagueId} not found`);
            }
            return await response.json()
        } catch (error) {
            console.error('Error fetching league:', error);
            throw error;
        }
    }

    // Get all rosters in a league with current players and settings - parameters: leagueId
    async getLeagueRosters(leagueId: string) {
        try {
        const response = await fetch(`${this.baseUrl}/league/${leagueId}/rosters`);
        if (!response.ok) {
            throw new Error(`Failed to fetch rosters for league ${leagueId}`);
        }
        return await response.json();
        } catch (error) {
        console.error('Error fetching league rosters:', error);
        throw error;
        }
    }
 
    // Get all players from a sports league - parameters: type_of_sport
    async getAllPlayers(type_of_sport: string) {
        try {
            const response = await fetch(`${this.baseUrl}/players/${type_of_sport}`)
            if (!response.ok)
                throw new Error(`Failed to fetch all players from the ${type_of_sport}`);
            return await response.json()
        } catch (error) {
            console.error('Error fetching all players:', error);
            throw error;
        }
    }

}

export const sleeperAPI = new SleeperAPI()