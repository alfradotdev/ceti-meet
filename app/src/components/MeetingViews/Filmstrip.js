import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { withStyles } from '@material-ui/core/styles';
import classnames from 'classnames';
import {
	videoBoxesSelector
} from '../Selectors';
import { withRoomContext } from '../../RoomContext';
import Me from '../Containers/Me';
import Peer from '../Containers/Peer';
import SpeakerPeer from '../Containers/SpeakerPeer';
import Grid from '@material-ui/core/Grid';
import * as roomActions from '../../actions/roomActions';
import * as appPropTypes from '../appPropTypes';
import Pagination from '../Controls/Pagination';

const TOP_V = window.style.topV;
const PADDING_V = window.style.paddingV;
const FILMSTRING_PADDING_V = 0;
const FILMSTRING_PADDING_H = 10;

const FILL_RATE = window.style.fillRate;
const BOX_SIZE = { minWidth: 110, minHeight: 90 };

const styles = (theme) =>
	({
		root :
		{
			height              : '100%',
			width               : '100%',
			display             : 'flow-root',
			gridTemplateColumns : '1fr',
			gridTemplateRows    : '1fr 0.25fr',
			position            : 'relative'
		},
		peerContainer : {
			flexWrap                     : 'nowrap',
			position                     : 'relative',
			top                          : 0,
			'&::-webkit-scrollbar-track' :
				{
					'-webkit-box-shadow' : 'inset 0 0 6px rgba(0,0,0,0.3)',
					'border-radius'      : '0px',
					'background-color'   : '#888888'
				},
			'&::-webkit-scrollbar' :
				{
					/* height             : '12px',*/
					'background-color' : '#605e5e'
				},
			'&::-webkit-scrollbar-thumb' :
				{
					'border-radius'      : '10px',
					'-webkit-box-shadow' : 'inset 0 0 6px rgba(0,0,0,.3)',
					'background-color'   : '#555'
				}
		},
		filmStrip :
		{
			gridArea : '1 / 1 / 1 / 1'
		},
		speaker :
			{
				gridArea       : '2 / 1 / 2 / 1',
				display        : 'flex',
				justifyContent : 'center',
				alignItems     : 'center'
			},
		filmItem :
		{
			display : 'flex'
		},
		hiddenToolBar :
		{
			paddingTop : PADDING_V,
			transition : 'padding .5s',
			height     : `calc(100% - ${PADDING_V}px)`
		},
		showingToolBar :
		{
			top                            : window.style.topVLg,
			paddingTop                     : PADDING_V,
			transition                     : 'padding .5s',
			height                         : `calc(100% - ${window.style.topVLg + PADDING_V}px)`,
			[theme.breakpoints.down('xs')] :
				{
					top    : window.style.topV,
					height : `calc(100% - ${TOP_V + PADDING_V}px)`
				}
		},
		paginationContainer : {
			display        : 'flex',
			justifyContent : 'flex-end',
			'& > *'        : {
				marginTop : theme.spacing(2)
			},
			'& .MuiPaginationItem-root' : {
				color : 'white'
			}
		}
	});

class Filmstrip extends React.PureComponent
{
	constructor(props)
	{
		super(props);

		this.resizeTimeout = null;

		this.rootContainer = React.createRef();

		this.activePeerContainer = React.createRef();

		this.paginationContainer = React.createRef();

		this.filmStripContainer = React.createRef();
	}

	state = {
		lastSpeaker : null
	};

	// Find the name of the peer which is currently speaking. This is either
	// the latest active speaker, or the manually selected peer, or, if no
	// person has spoken yet, the first peer in the list of peers.
	getActivePeerId = () =>
	{
		const {
			selectedPeerId,
			peers,
			myId
		} = this.props;

		const { lastSpeaker } = this.state;

		if (selectedPeerId && (peers[selectedPeerId] || selectedPeerId === myId))
		{
			return this.props.selectedPeerId;
		}

		if (lastSpeaker && (peers[lastSpeaker] || lastSpeaker === myId))
		{
			return this.state.lastSpeaker;
		}

		return myId;
	};

	isSharingCamera = (peerId) => this.props.peers[peerId] &&
		this.props.peers[peerId].consumers.some((consumer) =>
			this.props.consumers[consumer].source === 'screen');

	updateDimensions = () =>
	{
		const {
			toolbarsVisible,
			permanentTopBar,
			boxes,
			aspectRatio,
			permanentHideTopBar
		} = this.props;

		const newState = {};

		const root = this.rootContainer.current;

		if (!root)
			return;

		const availableWidth = root.clientWidth;

		// Grid is:
		// 4/5 speaker
		// 1/5 filmstrip
		const availableSpeakerHeight = (root.clientHeight * 0.83) -
			((toolbarsVisible || permanentTopBar) && !permanentHideTopBar ? TOP_V : 0);

		const availableFilmstripHeight = root.clientHeight * 0.17;

		const speaker = this.activePeerContainer.current;

		if (speaker)
		{
			let speakerWidth = availableWidth;

			let speakerHeight = speakerWidth / aspectRatio;

			if (speakerHeight > availableSpeakerHeight)
			{
				speakerHeight = availableSpeakerHeight;
				speakerWidth = speakerHeight * aspectRatio;
			}

			newState.speakerWidth = speakerWidth;
			newState.speakerHeight = speakerHeight;
		}

		const filmStrip = this.filmStripContainer.current;

		if (filmStrip)
		{
			let filmStripHeight = availableFilmstripHeight - FILMSTRING_PADDING_V;

			if (filmStripHeight < BOX_SIZE.minHeight)
			{
				filmStripHeight = BOX_SIZE.minHeight;
			}

			let filmStripWidth = filmStripHeight * aspectRatio;

			if (
				(filmStripWidth * boxes) >
				(availableWidth - FILMSTRING_PADDING_H)
			)
			{
				filmStripWidth = (availableWidth - FILMSTRING_PADDING_H) / boxes;
				if (filmStripWidth < BOX_SIZE.minWidth)
				{
					filmStripWidth = BOX_SIZE.minWidth;
				}

				filmStripHeight = filmStripWidth / aspectRatio;
			}

			newState.filmStripWidth = filmStripWidth * FILL_RATE;
			newState.filmStripHeight = filmStripHeight * FILL_RATE;
		}

		this.setState({
			...newState
		});
	};

	componentDidMount()
	{
		// window.resize event listener
		window.addEventListener('resize', () =>
		{
			// clear the timeout
			clearTimeout(this.resizeTimeout);

			// start timing for event "completion"
			this.resizeTimeout = setTimeout(() => this.updateDimensions(), 250);
		});

		this.updateDimensions();
	}

	componentWillUnmount()
	{
		window.removeEventListener('resize', this.updateDimensions);
	}

	componentDidUpdate(prevProps)
	{
		if (prevProps !== this.props)
		{
			if (
				this.props.activeSpeakerId != null
			)
			{
				// eslint-disable-next-line react/no-did-update-set-state
				this.setState({
					lastSpeaker : this.props.activeSpeakerId
				});
			}

			this.updateDimensions();
		}
	}

	render()
	{
		const {
			roomClient,
			peers,
			myId,
			advancedMode,

			toolbarsVisible,
			permanentTopBar,
			classes,
			permanentHideTopBar,
			room
		} = this.props;

		const activePeerId = this.getActivePeerId();

		const speakerStyle =
		{
			width  : this.state.speakerWidth,
			height : this.state.speakerHeight
		};

		const peerStyle =
		{
			width  : this.state.filmStripWidth,
			height : this.state.filmStripHeight
		};

		const meIdentifier = `${myId}filmstrip`;
		const activePeerIdentifier = `${activePeerId}filmstrip-speaker`;

		if (typeof window.currentPage == 'undefined')
		{
			window.currentPage = 0;
		}

		const paginate = (arr, size) =>
		{
			return arr.reduce((acc, val, i) =>
			{
				const idx = Math.floor(i / size);

				const page = acc[idx] || (acc[idx] = []);

				page.push(val);

				return acc;
			}, []);
		};

		window.pageSize = document.body.clientWidth / BOX_SIZE.minWidth;

		let showScroll = false;

		if (document.body.clientWidth < ((window.pageSize + 1) * peerStyle.width))
		{
			showScroll = true;
		}

		const peersPaged = paginate(Object.keys(peers), window.pageSize);

		let pItems = {};

		window['peerPaginated'] = peersPaged.length;

		if (typeof peersPaged != 'undefined')
		{
			if (typeof peersPaged[room.currentPage] != 'undefined')
			{
				pItems = peersPaged[room.currentPage];

				if (!pItems.includes(activePeerId) && activePeerId !== myId)
				{
					if (pItems.length >= window.pageSize)
					{
						pItems.pop();
					}
					pItems.unshift(activePeerId);
				}

				const { lastSpeaker } = this.state;

				if (activePeerId !== lastSpeaker && !pItems.includes(lastSpeaker) && lastSpeaker !== myId)
				{
					if (pItems.length >= window.pageSize)
					{
						pItems.pop();
					}
					pItems.unshift(lastSpeaker);
				}
			}
		}

		const itemsCount = pItems ? pItems.length : 0;

		return (
			<div
				className={classnames(
					classes.root,
					toolbarsVisible || permanentTopBar ?
						(permanentHideTopBar ?
							classes.hiddenToolBar : classes.showingToolBar)
						: classes.hiddenToolBar
				)}
				ref={this.rootContainer}
			>
				<div
					style={{
						width    : document.body.clientWidth,
						position : 'relative'
					}}
					className={classes.filmStrip}
					ref={this.filmStripContainer}
				>
					<Pagination/>
					<Grid container justify='center' spacing={0} className={classes.peerContainer} style={{
						overflowX      : showScroll ? 'auto' : 'hidden',
						overflowY      : 'hidden',
						width          : document.body.clientWidth,
						justifyContent	: (itemsCount * (peerStyle.width * ((1-FILL_RATE)+1))) >= document.body.clientWidth ? 'flex-start' : 'center'
					}}
					>
						<Grid key={myId} item>
							<div
								key={myId}
								onClick={() => roomClient.setSelectedPeer(myId)}
							>
								<Me
									advancedMode={advancedMode}
									style={peerStyle}
									smallContainer
									selected={this.props.selectedPeerId === myId}
									autoHideControls
								/>
							</div>
						</Grid>

						{ Object.keys(peers).map((peerId) =>
						{
							if (typeof peersPaged[room.currentPage] != 'undefined')
							{
								if (pItems.find((spotlightsElement) => spotlightsElement === peerId))
								{
									const peerIdentifier = `${peerId}filmstrip`;

									return (
										<Grid key={peerId} item>
											<div
												key={peerId}
												onClick={() => roomClient.setSelectedPeer(peerId)}
											>
												<Peer
													advancedMode={advancedMode}
													id={peerId}
													style={peerStyle}
													smallContainer
													propIdentifier={peerIdentifier}
													selected={this.props.selectedPeerId === peerId}
													autoHideControls
												/>
											</div>
										</Grid>
									);
								}
							}
						})}
					</Grid>
				</div>

				<div className={classes.speaker} ref={this.activePeerContainer}>
					{ peers[activePeerId] ?
						<SpeakerPeer
							advancedMode={advancedMode}
							id={activePeerId}
							style={speakerStyle}
							noSelectOnSpeaker
							propIdentifier={activePeerIdentifier}
						/>
						:
						<Me
							advancedMode={advancedMode}
							style={speakerStyle}
							noSelectOnSpeaker
							propIdentifier={meIdentifier}
							autoHideControls={false}
						/>
					}
				</div>
			</div>
		);
	}
}

Filmstrip.propTypes = {
	room                : appPropTypes.Room.isRequired,
	roomClient          : PropTypes.any.isRequired,
	activeSpeakerId     : PropTypes.string,
	advancedMode        : PropTypes.bool,
	peers               : PropTypes.object.isRequired,
	consumers           : PropTypes.object.isRequired,
	myId                : PropTypes.string.isRequired,
	selectedPeerId      : PropTypes.string,
	boxes               : PropTypes.number,
	toolbarsVisible     : PropTypes.bool.isRequired,
	toolAreaOpen        : PropTypes.bool.isRequired,
	permanentTopBar     : PropTypes.bool.isRequired,
	aspectRatio         : PropTypes.number.isRequired,
	classes             : PropTypes.object.isRequired,
	permanentHideTopBar : PropTypes.bool.isRequired,
	setCurrentPage      : PropTypes.func.isRequired
};

const mapStateToProps = (state) =>
{
	return {
		room                : state.room,
		activeSpeakerId     : state.room.activeSpeakerId,
		selectedPeerId      : state.room.selectedPeerId,
		peers               : state.peers,
		consumers           : state.consumers,
		myId                : state.me.id,
		boxes               : videoBoxesSelector(state),
		toolbarsVisible     : state.room.toolbarsVisible,
		toolAreaOpen        : state.toolarea.toolAreaOpen,
		aspectRatio         : state.settings.aspectRatio,
		permanentTopBar     : state.settings.permanentTopBar,
		permanentHideTopBar : state.room.permanentHideTopBar
	};
};

const mapDispatchToProps = (dispatch) =>
	({
		setCurrentPage : (currentPage) =>
		{
			dispatch(roomActions.setCurrentPage(currentPage));
		}
	});

export default withRoomContext(connect(
	mapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room === next.room &&
				prev.room.activeSpeakerId === next.room.activeSpeakerId &&
				prev.room.selectedPeerId === next.room.selectedPeerId &&
				prev.room.toolbarsVisible === next.room.toolbarsVisible &&
				prev.toolarea.toolAreaOpen === next.toolarea.toolAreaOpen &&
				prev.settings.permanentTopBar === next.settings.permanentTopBar &&
				prev.room.permanentHideTopBar === next.room.permanentHideTopBar &&
				prev.settings.aspectRatio === next.settings.aspectRatio &&
				prev.peers === next.peers &&
				prev.consumers === next.consumers &&
				prev.room.currentPage === next.room.currentPage &&
				prev.me.id === next.me.id
			);
		}
	}
)(withStyles(styles, { withTheme: true })(Filmstrip)));