$(document).ready(function() {
    let currentExpression = '';
    let displayValue = '0';
    let isError = false;

    const $display = $('#display');
    const $expression = $('#expression');
    const $errorMessage = $('#errorMessage');
    const $historyList = $('#historyList');
    const $themeToggle = $('#themeToggle');
    const $clearHistory = $('#clearHistory');

    const API_BASE_URL = 'api/';

    function updateDisplay() {
        $display.text(displayValue);
        $expression.text(currentExpression);
    }

    function showError(message) {
        $errorMessage.text(message).addClass('show');
        $display.parent().addClass('shake');
        
        setTimeout(() => {
            $errorMessage.removeClass('show');
            $display.parent().removeClass('shake');
        }, 3000);
        
        isError = true;
    }

    function clearError() {
        $errorMessage.removeClass('show');
        isError = false;
    }

    function clear() {
        currentExpression = '';
        displayValue = '0';
        clearError();
        updateDisplay();
        $display.parent().addClass('pulse');
        setTimeout(() => $display.parent().removeClass('pulse'), 300);
    }

    function deleteLastChar() {
        if (isError) {
            clear();
            return;
        }
        
        if (currentExpression.length > 0) {
            currentExpression = currentExpression.slice(0, -1);
            displayValue = currentExpression || '0';
            updateDisplay();
        }
    }

    function appendValue(value) {
        if (isError) {
            clear();
        }
        
        const lastChar = currentExpression.slice(-1);
        const isOperator = ['+', '-', '*', '/'].includes(value);
        const lastIsOperator = ['+', '-', '*', '/'].includes(lastChar);
        
        if (isOperator && lastIsOperator) {
            currentExpression = currentExpression.slice(0, -1) + value;
        } else if (value === '.' && lastChar === '.') {
            return;
        } else {
            currentExpression += value;
        }
        
        displayValue = currentExpression;
        updateDisplay();
        
        $('.btn').addClass('pulse');
        setTimeout(() => $('.btn').removeClass('pulse'), 200);
    }

    function calculate() {
        if (!currentExpression || isError) return;

        const $calculateBtn = $('.btn-equals');
        $calculateBtn.prop('disabled', true).css('opacity', '0.6');

        $.ajax({
            url: API_BASE_URL + 'calculate.php',
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({
                expression: currentExpression
            }),
            success: function(response) {
                if (response.success) {
                    displayValue = response.result.toString();
                    currentExpression = '';
                    updateDisplay();
                    loadHistory();
                    
                    $display.parent().addClass('pulse');
                    setTimeout(() => $display.parent().removeClass('pulse'), 300);
                } else {
                    showError(response.error || 'Calculation error');
                }
            },
            error: function(xhr) {
                let errorMsg = 'Server error';
                if (xhr.responseJSON && xhr.responseJSON.error) {
                    errorMsg = xhr.responseJSON.error;
                }
                showError(errorMsg);
            },
            complete: function() {
                $calculateBtn.prop('disabled', false).css('opacity', '1');
            }
        });
    }

    function loadHistory() {
        $.ajax({
            url: API_BASE_URL + 'history.php',
            type: 'GET',
            success: function(response) {
                if (response.success && response.history) {
                    displayHistory(response.history);
                }
            },
            error: function() {
                console.error('Failed to load history');
            }
        });
    }

    function displayHistory(history) {
        if (!history || history.length === 0) {
            $historyList.html('<div class="history-empty">No calculations yet</div>');
            return;
        }

        let html = '';
        history.forEach(item => {
            const date = new Date(item.created_at);
            const timeStr = date.toLocaleString();
            
            html += `
                <div class="history-item" data-expression="${item.expression}" data-result="${item.result}">
                    <div class="history-expression">${escapeHtml(item.expression)}</div>
                    <div class="history-result">= ${escapeHtml(item.result)}</div>
                    <div class="history-time">${escapeHtml(timeStr)}</div>
                </div>
            `;
        });

        $historyList.html(html);
    }

    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return String(text).replace(/[&<>"']/g, m => map[m]);
    }

    function clearHistoryData() {
        if (!confirm('Are you sure you want to clear all calculation history?')) {
            return;
        }

        $.ajax({
            url: API_BASE_URL + 'clear-history.php',
            type: 'DELETE',
            success: function(response) {
                if (response.success) {
                    loadHistory();
                    
                    $historyList.addClass('pulse');
                    setTimeout(() => $historyList.removeClass('pulse'), 300);
                }
            },
            error: function() {
                showError('Failed to clear history');
            }
        });
    }

    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        $themeToggle.addClass('pulse');
        setTimeout(() => $themeToggle.removeClass('pulse'), 300);
    }

    function initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    $('.btn').on('click', function() {
        const $btn = $(this);
        const action = $btn.data('action');
        const value = $btn.data('value');

        if (action === 'clear') {
            clear();
        } else if (action === 'delete') {
            deleteLastChar();
        } else if (action === 'calculate') {
            calculate();
        } else if (value !== undefined) {
            appendValue(value.toString());
        }
    });

    $historyList.on('click', '.history-item', function() {
        const expression = $(this).data('expression');
        currentExpression = expression.toString();
        displayValue = currentExpression;
        clearError();
        updateDisplay();
        
        $(this).addClass('pulse');
        setTimeout(() => $(this).removeClass('pulse'), 300);
    });

    $clearHistory.on('click', clearHistoryData);
    $themeToggle.on('click', toggleTheme);

    $(document).on('keydown', function(e) {
        const key = e.key;

        if (key >= '0' && key <= '9') {
            appendValue(key);
        } else if (key === '.') {
            appendValue('.');
        } else if (key === '+' || key === '-') {
            appendValue(key);
        } else if (key === '*' || key === 'x' || key === 'X') {
            appendValue('*');
        } else if (key === '/') {
            e.preventDefault();
            appendValue('/');
        } else if (key === '(' || key === ')') {
            appendValue(key);
        } else if (key === 'Enter' || key === '=') {
            e.preventDefault();
            calculate();
        } else if (key === 'Escape') {
            clear();
        } else if (key === 'Backspace') {
            e.preventDefault();
            deleteLastChar();
        }
    });

    initTheme();
    loadHistory();
    
    setInterval(loadHistory, 30000);
});
