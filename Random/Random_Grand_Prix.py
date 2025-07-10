import random as rand

tracks = ["Austria", "Great Britain", "Qatar", "Jeddah", "Australia", "Bahrain"]

# def random_track(tracks):
#     """ This code prints out a random track from the list of tracks given in the list above """
#    track_chooser = rand.choice(tracks)
#    print(track_chooser)
    
# random_track(tracks)


def shuffled_tracks(tracks):
    """ This function takes the tracks in the list and shuffles them around for a grand prix """
    shuffled_tracks = tracks[:]  # creates a copy of the original list so that it doesn't mess up the original
    rand.shuffle(shuffled_tracks)
    print(*shuffled_tracks, sep=", ")  # prints the tracks in one line seperated by commas

shuffled_tracks(tracks)
