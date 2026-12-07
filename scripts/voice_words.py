"""Shared word matching for the story voice listening checks (7 December 2026).

Whisper writes numbers as digits ("70", "5th") and hears plural and possessive forms alike ("babies" for
"baby's"), so a clip that says the right word was listed for a retake. These rules count those as heard.
"""
import re

ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
ORD = {'one': 'first', 'two': 'second', 'three': 'third', 'five': 'fifth', 'eight': 'eighth', 'nine': 'ninth', 'twelve': 'twelfth'}


def number_word(n):
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10 - 2] + ('' if n % 10 == 0 else ONES[n % 10])
    if n == 100:
        return 'onehundred'
    return str(n)


def ordinal_word(n):
    w = number_word(n)
    for k, v in ORD.items():
        if w.endswith(k):
            return w[:-len(k)] + v
    return (w[:-1] + 'ieth') if w.endswith('y') else w + 'th'


def flat(s):
    s = s.lower().strip()
    m = re.fullmatch(r'(\d+)(st|nd|rd|th)?[.!?,]*', s)
    if m:
        n = int(m.group(1))
        return ordinal_word(n) if m.group(2) else number_word(n)
    return re.sub(r'[^a-z]', '', s)


SAME = [{'grey', 'gray'}, {'mum', 'mom'}, {'two', 'to', 'too'}, {'for', 'four'}, {'one', 'won'}, {'no', 'know'},
        {'wood', 'would'}, {'hole', 'whole'}, {'tail', 'tale'}, {'eight', 'ate'}, {'i', 'eye'}, {'be', 'bee', 'b'},
        {'see', 'sea', 'c'}, {'by', 'buy', 'bye'}, {'here', 'hear'}, {'there', 'their'}, {'right', 'write'},
        {'night', 'knight'}, {'son', 'sun'}, {'new', 'knew'}, {'red', 'read'}, {'blue', 'blew'}, {'wait', 'weight'},
        {'piece', 'peace'}, {'shoe', 'shoo'}, {'choo', 'chew', 'choose'}, {'sell', 'cell'}, {'its', 'it'},
        {'heard', 'herd'}, {'flies', 'flys'}, {'sam', 'sem'}]
SAME = [{flat(x) for x in g} for g in SAME]


def stem(w):
    w = re.sub(r'ies$', 'y', w)
    return w[:-1] if w.endswith('s') and len(w) > 3 else w


def same(word, token):
    a, b = flat(word), flat(token)
    if not a or not b:
        return False
    if a == b or stem(a) == stem(b):
        return True
    return any(a in g and b in g for g in SAME)


def heard_alone(word, heard):
    """True when a single-word clip was heard as exactly that word (no extra sound in front)."""
    tokens = [t for t in re.split(r"[\s,.!?;:…-]+", heard) if flat(t)]
    return len(tokens) == 1 and same(word, tokens[0])
