const API_BASE = 'https://openlibrary.org';
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        const loading = document.getElementById('loading');
        const errorDiv = document.getElementById('error');
        const noResults = document.getElementById('noResults');
        const results = document.getElementById('results');

        // Allow Enter key to search
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBooks();
            }
        });

        async function searchBooks() {
            const query = searchInput.value.trim();
            
            if (!query) {
                alert('Please enter a search keyword.');
                return;
            }

            // Show loading, hide others
            loading.style.display = 'block';
            errorDiv.style.display = 'none';
            noResults.style.display = 'none';
            results.style.display = 'none';
            searchBtn.disabled = true;
            searchBtn.textContent = 'Searching...';

            try {
                const response = await fetch(`${API_BASE}/search.json?q=${encodeURIComponent(query)}`);
                const data = await response.json();
                
                // Limit to 10 results
                const books = data.docs.slice(0, 10);
                displayResults(books);
                
            } catch (error) {
                console.error('Error fetching books:', error);
                errorDiv.textContent = 'Error fetching books. Please try again.';
                errorDiv.style.display = 'block';
            } finally {
                loading.style.display = 'none';
                searchBtn.disabled = false;
                searchBtn.textContent = 'Search Books';
            }
        }

        function displayResults(books) {
            if (books.length === 0) {
                noResults.style.display = 'block';
                return;
            }

            results.innerHTML = books.map(book => {
                const coverId = book.cover_i;
                const coverUrl = coverId ? 
                    `${API_BASE}/covers/${book.cover_i}-M.jpg` : 
                    '';
                
                return `
                    <div class="book-card">
                        <div class="book-cover">
                            ${coverUrl ? `<img src="${coverUrl}" alt="Cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">` : 
                                '<div style="display: flex;">📖</div>'}
                        </div>
                        <div class="book-info">
                            <div class="book-title">${book.title || 'Unknown Title'}</div>
                            <div class="book-author">
                                ${book.author_name ? 
                                    `Author: ${book.author_name.join(', ')}` : 
                                    'Author: Unknown'}
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            results.style.display = 'grid';
        }