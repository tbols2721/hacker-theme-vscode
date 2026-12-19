"""Python color cheat sheet for Pro Hacker Theme Electric in VS Code.

Open this file in the editor to see the colors. Run it to try the example.
"""

import math

# NEON GREEN       #39FF14   Bold keywords such as def, if, for, and return
# ELECTRIC CYAN    #00E5FF   Bold function names and calls, including print
# ELECTRIC CYAN    #00E5FF   Regular weight for escapes and f-string braces
# ELECTRIC BLUE    #50ABFF   Parameters and their uses, plus bold assignment
# SKY BLUE         #72D2FF   Imported modules such as math
# ORANGE           #FF983D   The instance and class parameters self and cls
# HACKER GREEN     #11C700   Ordinary variable names
# TURQUOISE        #00FFB3   String contents
# ACID LIME        #E0FF24   Numbers, True, False, None, and read-only constants
# VIOLET           #C182FF   Class declarations, type hints, and decorators
# CORAL            #FF726D   Built-in classes such as ValueError and int outside hints
# MAGENTA          #FF2BEB   Bold comparisons, arithmetic, and Boolean operators
# SAGE             #81A58B   Italic comments and docstrings
# GRAY             #AAAAAA   Punctuation such as commas and parentheses

MIN_SCORE = 80
ALLOWED = {"alpha", "beta"}


class Model:
    def __init__(self, name: str, score: int):
        self.name = name
        self.score = score

    @classmethod
    def from_fraction(cls, name: str, fraction: float):
        if not 0 <= fraction <= 1:
            raise ValueError("Expected a fraction between 0 and 1")
        return cls(name, math.floor(fraction * 100))


def ready(name: str, score: int, *, status="online"):
    """Check whether a model is ready to serve."""
    if not name or score < MIN_SCORE:
        return False
    return name in ALLOWED and status == "online"


models = [
    Model.from_fraction("alpha", 0.95),
    Model.from_fraction("beta", 0.72),
    Model.from_fraction("gamma", 0.90),
]

# Check readiness. The loop uses green "in" and the membership test uses magenta.
for model in models:
    if ready(model.name, model.score, status="online"):
        print(f"{model.name}\tready")
