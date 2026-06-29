// services/search/realtime.js
// Real-Time Search API with action_token support

async function realTimeSearch(client, query, actionToken) {
    try {
        console.log(`🔍 Searching for: "${query}"`);
        console.log(`🔑 Action Token present: ${actionToken ? ' ✅ Yes' : '❌ No'}`);

        // Build request parameters
        const params = {
            query: query,
            count: 5
        };

        // Add action_token if available (required for bot tokens)
        if (actionToken) {
            params.token = actionToken;
        }

        // PRIMARY: Use assistant.search.context (Real-Time Search API)
        try {
            const response = await client.apiCall('assistant.search.context', params);

            if (response.ok) {
                const messages = response.messages || [];
                if (messages.length > 0) {
                    console.log(`✅ Found ${messages.length} results using RTS API`);
                    return {
                        success: true,
                        messages: messages,
                        count: messages.length,
                        source: 'rts_api'
                    };
                }
            }
        } catch (rtsError) {
            console.log('RTS API error, trying fallback...');
        }

        // FALLBACK 1: Use search.messages
        try {
            const fallbackResponse = await client.apiCall('search.messages', {
                query: query,
                count: 5,
                sort: 'timestamp',
                sort_dir: 'desc'
            });

            if (fallbackResponse.ok && fallbackResponse.messages?.matches) {
                const matches = fallbackResponse.messages.matches || [];
                if (matches.length > 0) {
                    console.log(`✅ Found ${matches.length} results using search.messages`);
                    return {
                        success: true,
                        messages: matches,
                        count: matches.length,
                        source: 'search_messages'
                    };
                }
            }
        } catch (fallbackError) {
            console.log('search.messages failed too');
        }

        // FALLBACK 2: Try with action_token on search.messages
        if (actionToken) {
            try {
                const tokenResponse = await client.apiCall('search.messages', {
                    query: query,
                    count: 5,
                    sort: 'timestamp',
                    sort_dir: 'desc',
                    token: actionToken
                });

                if (tokenResponse.ok && tokenResponse.messages?.matches) {
                    const matches = tokenResponse.messages.matches || [];
                    if (matches.length > 0) {
                        console.log(`✅ Found ${matches.length} results using search.messages with token`);
                        return {
                            success: true,
                            messages: matches,
                            count: matches.length,
                            source: 'search_messages_token'
                        };
                    }
                }
            } catch (tokenError) {
                console.log('search.messages with token failed');
            }
        }

        // No results found
        console.log('❌ No results found for query');
        return {
            success: true,
            messages: [],
            count: 0
        };

    } catch (error) {
        console.error('Search error:', error.message);
        return {
            success: false,
            messages: [],
            count: 0,
            error: error.message
        };
    }
}

module.exports = { realTimeSearch };
