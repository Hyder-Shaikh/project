 let votes = {
            A: 0,
            B: 0,
            C: 0
        };

        function vote(party) {
            const ageInput = document.getElementById('voterAge');
            const errorMsg = document.getElementById('errorMsg');
            const age = parseInt(ageInput.value);

            // Reset error message
            errorMsg.style.display = 'none';

            // Validation
            if (!age || age < 18) {
                errorMsg.style.display = 'block';
                return;
            }

            // Record vote
            votes[party]++;
            alert(`Vote cast for Party ${party}!`);

            // Optional: Clear inputs after successful vote
            // document.getElementById('voterId').value = '';
            // document.getElementById('voterAge').value = '';
        }

        function showResult() {
            // Check if any votes have been cast (optional, but good for UX)
            const totalVotes = votes.A + votes.B + votes.C;

            let message = `Final Results:\n\n`;
            message += `Party A: ${votes.A}\n`;
            message += `Party B: ${votes.B}\n`;
            message += `Party C: ${votes.C}\n\n`;
            message += `Total Votes: ${totalVotes}`;

            // In a real app, you might find the winner here
            let maxVotes = Math.max(votes.A, votes.B, votes.C);
            let winners = [];
            if (maxVotes > 0) {
                if (votes.A === maxVotes) winners.push('Party A');
                if (votes.B === maxVotes) winners.push('Party B');
                if (votes.C === maxVotes) winners.push('Party C');
                message += `\n\nWinner: ${winners.join(', ')}`;
            }

            alert(message);
        }